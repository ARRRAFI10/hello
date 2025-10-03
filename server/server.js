const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const gameRoutes = require('./routes/gameRoutes');
const wordRoutes = require('./routes/wordRoutes');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shiritori', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.use('/api/game', gameRoutes);
app.use('/api/words', wordRoutes);

// Socket.IO for real-time gameplay
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-game', (gameId) => {
    socket.join(gameId);
    console.log(`User ${socket.id} joined game ${gameId}`);
  });

  socket.on('word-submitted', (data) => {
    socket.to(data.gameId).emit('word-update', data);
  });

  socket.on('game-state-update', (data) => {
    socket.to(data.gameId).emit('game-state-changed', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
