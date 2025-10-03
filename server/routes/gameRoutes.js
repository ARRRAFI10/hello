const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const { v4: uuidv4 } = require('uuid');

// Create new game
router.post('/create', async (req, res) => {
  try {
    const { player1Name, player2Name } = req.body;
    
    const game = new Game({
      gameId: uuidv4(),
      players: [
        { name: player1Name, score: 0 },
        { name: player2Name, score: 0 }
      ],
      gameStatus: 'active'
    });
    
    await game.save();
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get game by ID
router.get('/:gameId', async (req, res) => {
  try {
    const game = await Game.findOne({ gameId: req.params.gameId });
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update game state
router.put('/:gameId', async (req, res) => {
  try {
    const game = await Game.findOneAndUpdate(
      { gameId: req.params.gameId },
      req.body,
      { new: true }
    );
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
