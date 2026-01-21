import { useState, useEffect, useRef } from 'react';

function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer-container">
      <h1 className="timer-display">{formatTime(time)}</h1>
      <div className="timer-buttons">
        <button
          className={`timer-button ${isRunning ? 'timer-button-stop' : 'timer-button-start'}`}
          onClick={toggleTimer}
          aria-label={isRunning ? 'Stop timer' : 'Start timer'}
        >
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button
          className="timer-button timer-button-reset"
          onClick={resetTimer}
          aria-label="Reset timer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Timer;
