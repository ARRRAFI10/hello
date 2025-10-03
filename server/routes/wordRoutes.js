const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const DictionaryService = require('../services/dictionaryService');

// Submit word
router.post('/submit', async (req, res) => {
  try {
    const { gameId, word, playerId, timeUsed } = req.body;
    
    const game = await Game.findOne({ gameId });
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    // Get used words
    const usedWords = game.wordsUsed.map(w => w.word.toLowerCase());
    
    // Validate word structure
    const structureValidation = DictionaryService.validateWordStructure(
      word, 
      game.lastWord, 
      usedWords
    );
    
    if (!structureValidation.isValid) {
      return res.status(400).json({ 
        error: 'Invalid word', 
        details: structureValidation.errors 
      });
    }
    
    // Validate word meaning
    const meaningValidation = await DictionaryService.validateWord(word);
    
    if (!meaningValidation.isValid) {
      // Player loses points for invalid word
      game.players[playerId].score = Math.max(0, game.players[playerId].score - 1);
      
      await game.save();
      
      return res.status(400).json({ 
        error: 'Word not found in dictionary',
        game 
      });
    }
    
    // Calculate score
    const scoreData = DictionaryService.calculateScore(word, timeUsed);
    
    // Update game
    game.wordsUsed.push({
      word: word.toLowerCase(),
      player: playerId,
      timeUsed,
      points: scoreData.totalScore
    });
    
    game.players[playerId].score += scoreData.totalScore;
    game.lastWord = word.toLowerCase();
    game.currentPlayer = playerId === 0 ? 1 : 0;
    
    await game.save();
    
    res.json({
      success: true,
      game,
      wordData: {
        ...meaningValidation,
        score: scoreData
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get word history
router.get('/history/:gameId', async (req, res) => {
  try {
    const game = await Game.findOne({ gameId: req.params.gameId });
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    res.json(game.wordsUsed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
