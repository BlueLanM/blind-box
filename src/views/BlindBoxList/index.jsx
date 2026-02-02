import { useState, useEffect } from "react";
import "./index.css";

const BlindBoxList = ({ onSelectBlindBox }) => {
	const [blindBoxTypes, setBlindBoxTypes] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// 加载盲盒配置
		import("../../config/blindbox-config.json")
			.then(module => {
				setBlindBoxTypes(module.default.blindBoxTypes);
				setLoading(false);
			})
			.catch(error => {
				console.error("加载盲盒配置失败:", error);
				setLoading(false);
			});
	}, []);

	if (loading) {
		return (
			<div className="loading-container">
				<div className="loading-spinner">加载中...</div>
			</div>
		);
	}

	return (
		<div className="blind-box-list">
			<h1 className="title">🎁 盲盒商店 🎁</h1>
			<p className="subtitle">选择你喜欢的盲盒，开启惊喜之旅！</p>
      
			<div className="box-grid">
				{blindBoxTypes.map(boxType => (
					<div 
						key={boxType.id} 
						className="box-card"
						onClick={() => onSelectBlindBox(boxType)}
						style={{ borderColor: boxType.color }}
					>
						<div className="box-icon" style={{ backgroundColor: boxType.color }}>
							{boxType.icon}
						</div>
						<h2 className="box-name">{boxType.name}</h2>
						<p className="box-description">{boxType.description}</p>
            
						<div className="rewards-preview">
							<div className="rewards-title">可能获得：</div>
							<div className="rewards-list">
								{boxType.rewards.map(reward => (
									<div key={reward.id} className={`reward-item ${reward.rarity}`}>
										<span className="reward-icon">
											{reward.rarity === "secret" ? "❓" : (reward.icon || "🎁")}
										</span>
										<span className="reward-name">
											{reward.rarity === "secret" ? "隐藏款" : reward.name}
										</span>
										<span className="reward-prob">{reward.probability}</span>
									</div>
								))}
							</div>
						</div>
            
						<button className="select-button" style={{ backgroundColor: boxType.color }}>
              选择此盲盒
						</button>
					</div>
				))}
			</div>
		</div>
	);
};

export default BlindBoxList;