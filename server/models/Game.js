const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  gameId: {
    type: String,
    required: true,
    unique: true
  },
  players: [{
    name: String,
    score: { type: Number, default: 0 },
    timeBonus: { type: Number, default: 0 }
  }],
  currentPlayer: {
    type: Number,
    default: 0
  },
  wordsUsed: [{
    word: String,
    player: Number,
    timestamp: { type: Date, default: Date.now },
    timeUsed: Number,
    points: Number
  }],
  gameStatus: {
    type: String,
    enum: ['waiting', 'active', 'finished'],
    default: 'waiting'
  },
  lastWord: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Game', gameSchema);
