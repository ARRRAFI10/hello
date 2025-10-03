import React, { useState } from 'react';
import styled from 'styled-components';
import './App.css';
import GameBoard from './components/GameBoard';
import GameSetup from './components/GameSetup';
import { GameProvider } from './context/GameContext';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Arial', sans-serif;
`;

const GameContainer = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  max-width: 800px;
  width: 90%;
  min-height: 600px;
`;

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameData, setGameData] = useState(null);

  return (
    <GameProvider>
      <AppContainer>
        <GameContainer>
          {!gameStarted ? (
            <GameSetup 
              onGameStart={(data) => {
                setGameData(data);
                setGameStarted(true);
              }} 
            />
          ) : (
            <GameBoard gameData={gameData} />
          )}
        </GameContainer>
      </AppContainer>
    </GameProvider>
  );
}

export default App;
