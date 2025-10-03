import React from 'react';
import styled from 'styled-components';

const HistoryContainer = styled.div`
  background: #f8f9fa;
  border-radius: 10px;
  padding: 1rem;
  flex: 1;
  overflow-y: auto;
`;

const Title = styled.h3`
  margin: 0 0 1rem 0;
  color: #333;
  text-align: center;
`;

const WordList = styled.div`
  max-height: 300px;
  overflow-y: auto;
`;

const WordItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  margin: 0.25rem 0;
  background: white;
  border-radius: 6px;
  border-left: 4px solid ${props => props.playerColor};
  font-size: 0.9rem;
`;

const WordText = styled.span`
  font-weight: bold;
  text-transform: capitalize;
`;

const WordInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 0.8rem;
  color: #666;
`;

const EmptyState = styled.div`
  text-align: center;
  color: #999;
  font-style: italic;
  padding: 2rem 0;
`;

function WordHistory({ words, players }) {
  const playerColors = ['#2196f3', '#4caf50'];

  if (!words || words.length === 0) {
    return (
      <HistoryContainer>
        <Title>📝 Word History</Title>
        <EmptyState>No words yet. Start the game!</EmptyState>
      </HistoryContainer>
    );
  }

  return (
    <HistoryContainer>
      <Title>📝 Word History ({words.length})</Title>
      <WordList>
        {words.slice().reverse().map((wordData, index) => (
          <WordItem 
            key={words.length - index} 
            playerColor={playerColors[wordData.player]}
          >
            <div>
              <WordText>{wordData.word}</WordText>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>
                by {players[wordData.player]?.name}
              </div>
            </div>
            <WordInfo>
              <span>+{wordData.points} pts</span>
              <span>{wordData.timeUsed}s</span>
            </WordInfo>
          </WordItem>
        ))}
      </WordList>
    </HistoryContainer>
  );
}

export default WordHistory;
