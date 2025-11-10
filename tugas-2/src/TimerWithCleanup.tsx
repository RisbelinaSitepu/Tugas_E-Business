import React, { useEffect, useState } from 'react';

const TimerWithCleanup: React.FC = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }

    // Cleanup function - runs when component unmounts or when isRunning changes
    return () => {
      if (interval) {
        console.log('Cleaning up interval');
        clearInterval(interval);
      }
    };
  }, [isRunning]); // Dependency: effect re-runs when isRunning changes

  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>Timer with Cleanup</h1>
      
      <div style={{ fontSize: '48px', fontWeight: 'bold', margin: '20px 0', color: '#333' }}>
        {formatTime(time)}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={startTimer}
          disabled={isRunning}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            opacity: isRunning ? 0.6 : 1
          }}
        >
          Start
        </button>
        <button 
          onClick={pauseTimer}
          disabled={!isRunning}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#ffc107',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            opacity: !isRunning ? 0.6 : 1
          }}
        >
          Pause
        </button>
        <button 
          onClick={resetTimer}
          style={{ 
            padding: '10px 20px', 
            margin: '5px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        backgroundColor: '#e9ecef', 
        borderRadius: '5px',
        textAlign: 'left'
      }}>
        <p><strong>How it works:</strong></p>
        <ul>
          <li>useEffect runs when isRunning state changes</li>
          <li>Cleanup function clears interval when component unmounts or isRunning becomes false</li>
          <li>Prevents memory leaks by cleaning up intervals</li>
        </ul>
      </div>
    </div>
  );
};

export default TimerWithCleanup;