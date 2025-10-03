import React, { createContext, useContext, useReducer } from 'react';

const GameContext = createContext();

const initialState = {
  game: null,
  currentPlayer: 0,
  timeLeft: 30,
  isTimerRunning: false,
  wordHistory: [],
  scores: [0, 0],
  lastSubmittedWord: null,
  error: null,
  loading: false
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_GAME':
      return {
        ...state,
        game: action.payload,
        currentPlayer: action.payload.currentPlayer,
        wordHistory: action.payload.wordsUsed,
        scores: action.payload.players.map(p => p.score)
      };
    
    case 'START_TIMER':
      return {
        ...state,
        isTimerRunning: true,
        timeLeft: 30
      };
    
    case 'STOP_TIMER':
      return {
        ...state,
        isTimerRunning: false
      };
    
    case 'TICK_TIMER':
      return {
        ...state,
        timeLeft: Math.max(0, state.timeLeft - 1)
      };
    
    case 'SWITCH_PLAYER':
      return {
        ...state,
        currentPlayer: state.currentPlayer === 0 ? 1 : 0,
        timeLeft: 30,
        isTimerRunning: true
      };
    
    case 'ADD_WORD':
      return {
        ...state,
        wordHistory: [...state.wordHistory, action.payload],
        lastSubmittedWord: action.payload
      };
    
    case 'UPDATE_SCORES':
      return {
        ...state,
        scores: action.payload
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
