"use client";

import { useEffect, useState } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTime((previousTime) => previousTime + 10);
      }, 10);
    }

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  function handleStart() {
    setIsRunning(true);
  }

  function handleStop() {
    setIsRunning(false);
  }

  function handleReset() {
    setIsRunning(false);
    setTime(0);
  }

  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);

  function formatNumber(number) {
    return String(number).padStart(2, "0");
  }

  return (
    <div className="stopwatch-container">
      <div className="stopwatch-card">
        <h1>Stopwatch</h1>

        <div className="timer">
          <span>{formatNumber(minutes)}</span>
          <span>:</span>
          <span>{formatNumber(seconds)}</span>
          <span>:</span>
          <span>{formatNumber(milliseconds)}</span>
        </div>

        <p className="timer-label">Minutes : Seconds : Milliseconds</p>

        <div className="button-container">
          <button
            className="start-button"
            onClick={handleStart}
            disabled={isRunning}
          >
            Start
          </button>

          <button
            className="stop-button"
            onClick={handleStop}
            disabled={!isRunning}
          >
            Stop
          </button>

          <button className="reset-button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}