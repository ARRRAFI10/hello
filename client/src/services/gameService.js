import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const createGame = async (player1Name, player2Name) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/game/create`, {
      player1Name,
      player2Name
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getGame = async (gameId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/game/${gameId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const submitWord = async (gameId, word, playerId, timeUsed) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/words/submit`, {
      gameId,
      word,
      playerId,
      timeUsed
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getWordHistory = async (gameId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/words/history/${gameId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
