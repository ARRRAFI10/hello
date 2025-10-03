import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useGame } from '../context/GameContext';

const TimerContainer = styled.div`
  text-align: center;
  padding: 1rem;
  background: ${props => props.timeLeft <= 10 ? '#ffebee' : '#f8f9fa'};
  border-radius: 10px;
  border: 2px solid ${props => props.timeLeft <= 10 ? '#f44336' : '#ddd'};
`;

const TimerDisplay = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.timeLeft <= 10 ? '#d32f2f' : '#333'};
  margin-bottom: 0.5rem;
`;

const TimerBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
`;

const TimerProgress = styled.div`
  height: 100%;
  background: ${props => props.percentage > 33 ? '#4caf50' : props.percentage > 16 ? '#ff9800' : '#f44336'};
  width: ${props => props.percentage}%;
  transition: width 1s linear, background-color 0.3s;
`;

function Timer({ timeLeft, isRunning, onTimeUp }) {
  const { dispatch } = useGame();

  useEffect(() => {
    let interval = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    } else if (timeLeft === 0) {
      onTimeUp();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, dispatch, onTimeUp]);

  const percentage = (timeLeft / 30) * 100;

  return (
    <TimerContainer timeLeft={timeLeft}>
      <TimerDisplay timeLeft={timeLeft}>
        ⏰ {timeLeft}s
      </TimerDisplay>
      <TimerBar>
        <TimerProgress percentage={percentage} />
      </TimerBar>
      {timeLeft <= 10 && timeLeft > 0 && (
        <div style={{ color: '#d32f2f', fontSize: '0.9rem', marginTop: '0.5rem' }}>
          Hurry up! ⚡
        </div>
      )}
    </TimerContainer>
  );
}

export default Timer;
