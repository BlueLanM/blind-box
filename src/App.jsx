import { useState } from "react";
import BlindBoxList from "./views/BlindBoxList";
import BlindBoxDraw from "./views/BlindBoxDraw";
import "./App.css";

function App() {
	const [selectedBoxType, setSelectedBoxType] = useState(null);

	const handleSelectBlindBox = (boxType) => {
		setSelectedBoxType(boxType);
	};

	const handleBackToList = () => {
		setSelectedBoxType(null);
	};

	return (
		<div className="App">
			{!selectedBoxType ? (
				<BlindBoxList onSelectBlindBox={handleSelectBlindBox} />
			) : (
				<BlindBoxDraw boxType={selectedBoxType} onBackToList={handleBackToList} />
			)}
		</div>
	);
}

export default App;