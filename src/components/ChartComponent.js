import React from "react";

const ChartComponent = ({ data, highlightedState, onBarHover }) => {
  const max = Math.max(...data.map(d => d.totalVaccinations));
  return (
    <div style={{
      display: "flex",
      gap: 12,
      height: 180,
      alignItems: "flex-end",
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: 12,
      marginTop: 30
    }}>
      {data.map(({ state, totalVaccinations }) => {
        const isHighlighted = state === highlightedState;
        const barHeight = (totalVaccinations / max) * 150;
        return (
          <div
            key={state}
            style={{ width: 28, textAlign: "center", cursor: "pointer" }}
            onMouseEnter={() => onBarHover && onBarHover(state)}
            onMouseLeave={() => onBarHover && onBarHover(null)}
            title={`${state}: ${totalVaccinations.toLocaleString()}`}
          >
            <div style={{
              height: barHeight,
              background: isHighlighted ? "orange" : "#3f51b5",
              borderRadius: 6,
              transition: "all 0.2s",
              boxShadow: isHighlighted ? "0 0 16px orange" : "none"
            }} />
            <div style={{ fontSize: 10, marginTop: 6, whiteSpace: "nowrap" }}>
              {state}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChartComponent;
