import React, { useState, useEffect, useRef } from "react";

function App() {
  const [time, setTime] = useState("");        // user input
  const [timeLeft, setTimeLeft] = useState(0); // countdown value
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  // Countdown effect
  useEffect(() => {
    if (isRunning && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isPaused, timeLeft]);

  // When timer reaches 0 → play sound
  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Play local sound from public folder
      const beep = new Audio(process.env.PUBLIC_URL + "/beep.wav");
      beep.play();
    }
  }, [timeLeft, isRunning]);

  // Start timer
  const handleStart = () => {
    if (time > 0) {
      setTimeLeft(Number(time));
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  // Pause/Resume
  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  // Reset
  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(0);
    setTime("");
  };

  // Progress bar width
  const progressWidth = time > 0 ? (timeLeft / time) * 100 : 0;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>⏳ Countdown Timer</h1>

      <input
        type="number"
        placeholder="Enter time in seconds"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        disabled={isRunning}
        style={{ padding: "10px", fontSize: "16px" }}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleStart} disabled={isRunning || time <= 0}>
          Start
        </button>
        <button onClick={handlePauseResume} disabled={!isRunning}>
          {isPaused ? "Resume" : "Pause"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>

      <h2 style={{ marginTop: "20px" }}>{timeLeft} seconds</h2>

      {timeLeft === 0 && !isRunning && <h3>✅ Time’s up!</h3>}

      {/* Progress bar */}
      <div
        style={{
          width: "80%",
          height: "20px",
          margin: "20px auto",
          background: "#ddd",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            width: `${progressWidth}%`,
            height: "100%",
            background: "tomato",
            borderRadius: "10px",
            transition: "width 1s linear",
          }}
        ></div>
      </div>
    </div>
  );
}

export default App;
