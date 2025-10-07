import React, { useState } from "react";
import vaccinationData from "./data/vaccinationData";
import IndiaMap from "./components/IndiaMap";


function App() {
  const [hoveredState, setHoveredState] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      
      <IndiaMap data={vaccinationData} onStateHover={setHoveredState} />
      
    </div>
  );
}

export default App;
