import React, { useState } from 'react';
import styled from 'styled-components';
import { createGame } from '../services/gameService';

const SetupContainer = styled.div`
  text-align: center;
  padding: 2rem;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 2rem;
  font-size: 2.5rem;
`;

const Subtitle = styled.p`
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
`;

const Input = styled.input`
  padding: 1rem;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Rules = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  margin: 2rem 0;
  text-align: left;
`;

const RulesList = styled.ul`
  margin: 1rem 0;
  padding-left: 1.5rem;
  
  li {
    margin: 0.5rem 0;
    color: #555;
  }
`;

function GameSetup({ onGameStart }) {
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!player1Name.trim() || !player2Name.trim()) {
      alert('Please enter names for both players');
      return;
    }

    setLoading(true);
    try {
      const gameData = await createGame(player1Name.trim(), player2Name.trim());
      onGameStart(gameData);
    } catch (error) {
      alert('Failed to create game. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SetupContainer>
      <Title>🎯 Shiritori Game</Title>
      <Subtitle>
        A word game where each word must start with the last letter of the previous word!
      </Subtitle>

      <Rules>
        <h3>📋 Game Rules:</h3>
        <RulesList>
          <li>Players take turns entering words</li>
          <li>Each word must start with the last letter of the previous word</li>
          <li>Words must be at least 4 letters long</li>
          <li>Words cannot be repeated</li>
          <li>You have 30 seconds per turn</li>
          <li>Faster answers give bonus points!</li>
          <li>Invalid words lose you 1 point</li>
        </RulesList>
      </Rules>

      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Player 1 Name"
          value={player1Name}
          onChange={(e) => setPlayer1Name(e.target.value)}
          maxLength={20}
        />
        <Input
          type="text"
          placeholder="Player 2 Name"
          value={player2Name}
          onChange={(e) => setPlayer2Name(e.target.value)}
          maxLength={20}
        />
        <Button type="submit" disabled={loading}>
          {loading ? 'Creating Game...' : 'Start Game 🚀'}
        </Button>
      </Form>
    </SetupContainer>
  );
}

export default GameSetup;
