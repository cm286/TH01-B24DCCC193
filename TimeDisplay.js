import React from "react";

function TimeDisplay({ time }) {
  return <h3>{time.toLocaleTimeString()}</h3>;
}

export default TimeDisplay;
