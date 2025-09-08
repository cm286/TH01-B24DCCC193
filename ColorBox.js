import React from "react";

function ColorBox({ color }) {
  return (
    <div
      style={{
        marginTop: "10px",
        width: "200px",
        height: "100px",
        backgroundColor: color,
        border: "1px solid #333",
      }}
    >
      <p style={{ textAlign: "center", color: "#fff", lineHeight: "100px" }}>
        {color}
      </p>
    </div>
  );
}

export default ColorBox;
