import React from 'react';
import styled from 'styled-components';

const ScoreBoardContainer = styled.div`
  background: #f8f9fa;
  border-radius: 10px;
  padding: 1rem;
`;

const Title = styled.h3`
  margin: 0 0 1rem 0;
  color: #333;
  text-align: center;
`;

const PlayerScore = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  margin: 0.5rem 0;
  background: ${props => props.active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  border-radius: 8px;
  border: 2px solid ${props => props.active ? 'transparent' : '#e0e0e0'};
`;

const PlayerName = styled.span`
  font-weight: bold;
`;

const Score = styled.span`
  font-size: 1.2rem;
  font-weight: bold;
`;

function ScoreBoard({ players, currentPlayer }) {
  return (
    <ScoreBoardContainer>
      <Title>🏆 Scores</Title>
      {players.map((player, index) => (
        <PlayerScore key={index} active={index === currentPlayer}>
          <PlayerName>{player.name}</PlayerName>
          <Score>{player.score} pts</Score>
        </PlayerScore>
      ))}
    </ScoreBoardContainer>
  );
}

export default ScoreBoard;
