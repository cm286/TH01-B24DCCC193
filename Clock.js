import React, { useState, useEffect } from "react";
import TimeDisplay from "./TimeDisplay";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return <TimeDisplay time={time} />;
}

export default Clock;
