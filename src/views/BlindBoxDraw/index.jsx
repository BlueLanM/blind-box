import { useState, useEffect } from "react";
import "./index.css";

const BlindBoxDraw = ({ boxType, onBackToList }) => {
	const [boxes, setBoxes] = useState([]);
	const [selectedBox, setSelectedBox] = useState(null);
	const [openedBox, setOpenedBox] = useState(null);
	const [reward, setReward] = useState(null);
	const [showReward, setShowReward] = useState(false);
	const [isAnimating, setIsAnimating] = useState(false);

	useEffect(() => {
		// 初始化6个盲盒
		setBoxes(Array(6).fill(null).map((_, index) => ({
			id: index,
			isOpened: false
		})));
	}, [boxType]);

	// 根据概率抽取奖励
	const drawReward = () => {
		const rewards = boxType.rewards;
		
		// 将概率字符串（如 "1:6"）转换为数值
		const rewardsWithWeight = rewards.map(reward => {
			const [numerator, denominator] = reward.probability.split(":").map(Number);
			return {
				...reward,
				weight: numerator / denominator
			};
		});
		
		// 计算总权重
		const totalWeight = rewardsWithWeight.reduce((sum, r) => sum + r.weight, 0);
		
		// 生成随机数
		let random = Math.random() * totalWeight;
		
		// 根据权重选择奖励
		for (const reward of rewardsWithWeight) {
			random -= reward.weight;
			if (random <= 0) {
				return reward;
			}
		}
    
		// 保险：返回最后一个奖励
		return rewards[rewards.length - 1];
	};

	const handleBoxClick = (boxId) => {
		if (isAnimating || openedBox !== null) return;

		setIsAnimating(true);
		setSelectedBox(boxId);

		// 动画延迟后显示奖励
		setTimeout(() => {
			const drawnReward = drawReward();
			setReward(drawnReward);
			setOpenedBox(boxId);
      
			// 更新盲盒状态
			setBoxes(prevBoxes => 
				prevBoxes.map(box => 
					box.id === boxId ? { ...box, isOpened: true } : box
				)
			);

			setTimeout(() => {
				setShowReward(true);
				setIsAnimating(false);
			}, 500);
		}, 1500);
	};

	const handleTryAgain = () => {
		setSelectedBox(null);
		setOpenedBox(null);
		setReward(null);
		setShowReward(false);
		setBoxes(Array(6).fill(null).map((_, index) => ({
			id: index,
			isOpened: false
		})));
	};

	return (
		<div className="blind-box-draw" style={{ background: `linear-gradient(135deg, ${boxType.color}22, ${boxType.color}55)` }}>
			<div className="draw-header">
				<button className="back-button" onClick={onBackToList}>
          ← 返回列表
				</button>
				<h1 className="draw-title">
					{boxType.icon} {boxType.name}
				</h1>
				<p className="draw-subtitle">选择一个盲盒打开，获取神秘奖励！</p>
			</div>

			<div className="boxes-container">
				{boxes.map(box => (
					<div
						key={box.id}
						className={`mystery-box ${selectedBox === box.id ? "selected" : ""} ${box.isOpened ? "opened" : ""}`}
						onClick={() => handleBoxClick(box.id)}
						style={{ 
							cursor: (isAnimating || openedBox !== null) ? "not-allowed" : "pointer",
							borderColor: boxType.color
						}}
					>
						{!box.isOpened ? (
							<div className="box-front">
								<div className="box-icon-large" style={{ color: boxType.color }}>
									{boxType.icon}
								</div>
								<div className="box-number">#{box.id + 1}</div>
							</div>
						) : (
							<div className="box-opened">
								<div className="opened-icon">✨</div>
							</div>
						)}
					</div>
				))}
			</div>

			{showReward && reward && (
				<div className="reward-modal" onClick={() => {}}>
					<div className="reward-content" onClick={e => e.stopPropagation()}>
						<div className="reward-glow"></div>
						<div className={`reward-card ${reward.rarity}`}>
							<h2 className="congratulations">🎉 恭喜获得 🎉</h2>
							<div className="reward-icon-large">{reward.icon}</div>
							<h3 className="reward-name-large">{reward.name}</h3>
							<div className={`rarity-badge ${reward.rarity}`}>
								{reward.rarity === "secret" && "隐藏款 🌟"}
								{reward.rarity === "common" && "普通"}
								{reward.rarity === "legendary" && "传说"}
								{reward.rarity === "epic" && "史诗"}
								{reward.rarity === "rare" && "稀有"}
							</div>
							<div className="reward-actions">
								<button className="action-button primary" onClick={handleTryAgain}>
                  再抽一次
								</button>
								<button className="action-button secondary" onClick={onBackToList}>
                  换个盲盒
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{!openedBox && (
				<div className="hint-text">
          💡 点击任意盲盒开启惊喜
				</div>
			)}
		</div>
	);
};

export default BlindBoxDraw;