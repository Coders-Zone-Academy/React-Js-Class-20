import { useState, useEffect } from "react";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      console.log(time.toLocaleTimeString());
    }, 1000);
    return () => {
      console.log("stop");
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h1>clock component</h1>
      <h3>could you tell me the time?, please</h3>
      <h3>{time.toLocaleTimeString()}</h3>
    </div>
  );
};

export default Clock;
