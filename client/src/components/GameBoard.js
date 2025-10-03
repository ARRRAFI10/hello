import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useGame } from '../context/GameContext';
import { submitWord } from '../services/gameService';
import ScoreBoard from './ScoreBoard';
import Timer from './Timer';
import WordHistory from './WordHistory';
import WordInput from './WordInput';

const GameContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
  height: 600px;
`;

const MainGame = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const PlayerTurn = styled.div`
  text-align: center;
  padding: 1rem;
  background: ${props => props.active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f8f9fa'};
  color: ${props => props.active ? 'white' : '#333'};
  border-radius: 10px;
  font-size: 1.2rem;
  font-weight: bold;
`;

const LastWord = styled.div`
  text-align: center;
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 10px;
  border-left: 4px solid #2196f3;
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c62828;
  padding: 1rem;
  border-radius: 10px;
  border-left: 4px solid #f44336;
  margin: 1rem 0;
`;

const SuccessMessage = styled.div`
  background: #e8f5e8;
  color: #2e7d32;
  padding: 1rem;
  border-radius: 10px;
  border-left: 4px solid #4caf50;
  margin: 1rem 0;
`;

function GameBoard({ gameData }) {
  const { state, dispatch } = useGame();
  const [currentWord, setCurrentWord] = useState('');
  const [message, setMessage] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    dispatch({ type: 'SET_GAME', payload: gameData });
    dispatch({ type: 'START_TIMER' });
    setStartTime(Date.now());
  }, [gameData, dispatch]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [state.currentPlayer]);

  const handleWordSubmit = async (word) => {
    if (!word.trim()) return;

    const timeUsed = Math.floor((Date.now() - startTime) / 1000);
    
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'STOP_TIMER' });

    try {
      const result = await submitWord(state.game.gameId, word.trim(), state.currentPlayer, timeUsed);
      
      if (result.success) {
        dispatch({ type: 'SET_GAME', payload: result.game });
        dispatch({ type: 'SWITCH_PLAYER' });
        setMessage({
          type: 'success',
          text: `Great! "${word}" is worth ${result.wordData.score.totalScore} points!`,
          definition: result.wordData.meaning
        });
        setStartTime(Date.now());
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Something went wrong!',
        details: error.response?.data?.details
      });
      
      if (error.response?.data?.game) {
        dispatch({ type: 'SET_GAME', payload: error.response.data.game });
      }
      
      dispatch({ type: 'START_TIMER' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
      setCurrentWord('');
    }
  };

  const handleTimeUp = () => {
    setMessage({
      type: 'error',
      text: `Time's up! ${state.game?.players[state.currentPlayer]?.name} loses 1 point.`
    });
    
    // Switch to next player
    dispatch({ type: 'SWITCH_PLAYER' });
    setStartTime(Date.now());
  };

  const getNextLetter = () => {
    if (state.game?.lastWord) {
      return state.game.lastWord.slice(-1).toUpperCase();
    }
    return null;
  };

  return (
    <GameContainer>
      <MainGame>
        <PlayerTurn active={true}>
          🎮 {state.game?.players[state.currentPlayer]?.name}'s Turn
        </PlayerTurn>

        <Timer 
          timeLeft={state.timeLeft}
          isRunning={state.isTimerRunning}
          onTimeUp={handleTimeUp}
        />

        {state.game?.lastWord && (
          <LastWord>
            <strong>Last word:</strong> {state.game.lastWord.toUpperCase()}
            <br />
            <small>Next word must start with: <strong>{getNextLetter()}</strong></small>
          </LastWord>
        )}

        {message && (
          <div>
            {message.type === 'error' ? (
              <ErrorMessage>
                {message.text}
                {message.details && (
                  <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                    {message.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                )}
              </ErrorMessage>
            ) : (
              <SuccessMessage>
                {message.text}
                {message.definition && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    <strong>Definition:</strong> {message.definition}
                  </div>
                )}
              </SuccessMessage>
            )}
          </div>
        )}

        <WordInput
          value={currentWord}
          onChange={setCurrentWord}
          onSubmit={handleWordSubmit}
          disabled={state.loading || !state.isTimerRunning}
          placeholder={getNextLetter() ? `Enter a word starting with "${getNextLetter()}"` : "Enter your first word"}
          ref={inputRef}
        />
      </MainGame>

      <Sidebar>
        <ScoreBoard 
          players={state.game?.players || []}
          currentPlayer={state.currentPlayer}
        />
        <WordHistory words={state.wordHistory} players={state.game?.players || []} />
      </Sidebar>
    </GameContainer>
  );
}

export default GameBoard;
