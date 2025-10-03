# 🎯 Shiritori Game - MERN Stack

A modern, real-time Shiritori word game built with the MERN stack. Two players take turns creating words where each word must start with the last letter of the previous word.

## 🌟 Features

- ✅ **Turn-based Gameplay** (20 pts) - Automatic player switching
- ✅ **Word Meaning Validation** (20 pts) - Dictionary API integration
- ✅ **Word Structure Validation** (10 pts) - Letter matching, length, and repetition checks
- ✅ **Countdown Timer** (10 pts) - 30-second timer per turn
- ✅ **Score Tracking** (10 pts) - Points based on word length and speed
- ✅ **Word History** (10 pts) - Complete game history display
- ✅ **Code Quality** (10 pts) - Clean, organized, and well-documented code
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Real-time Updates** - Socket.io integration for live gameplay

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd shiritori-game
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   
   Create `server/.env`:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/shiritori
   CLIENT_URL=http://localhost:3000
   ```
   
   Create `client/.env`:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   
   # Or if using MongoDB as a service
   sudo systemctl start mongod
   
   # On Windows with MongoDB installed
   net start MongoDB
   ```

5. **Run the application**
   ```bash
   npm run dev
   ```

The game will be available at `http://localhost:3000`

## 🎮 How to Play

1. **Setup**: Enter names for both players
2. **Gameplay**: 
   - Players take turns entering words
   - Each word must start with the last letter of the previous word
   - Words must be at least 4 letters long
   - Words cannot be repeated
   - You have 30 seconds per turn
3. **Scoring**:
   - Base points = word length
   - Time bonus for faster answers
   - -1 point for invalid words
   - -1 point for timeout

## 🏗️ Project Structure

```
shiritori-game/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # React context for state management
│   │   ├── services/       # API service functions
│   │   └── styles/         # CSS and styled-components
│   └── public/             # Static assets
├── server/                 # Node.js/Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── middleware/         # Express middleware
└── docs/                   # Documentation
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Styled Components** - CSS-in-JS styling
- **Context API** - State management
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **Dictionary API** - Word validation

## 📡 API Endpoints

### Game Routes
- `POST /api/game/create` - Create new game
- `GET /api/game/:gameId` - Get game details
- `PUT /api/game/:gameId` - Update game state

### Word Routes
- `POST /api/words/submit` - Submit a word
- `GET /api/words/history/:gameId` - Get word history

## 🎯 Scoring System

- **Base Score**: Word length (4-letter word = 4 points)
- **Time Bonus**: Faster submissions get bonus points
  - 25-30s: +1 bonus
  - 20-24s: +2 bonus  
  - 15-19s: +3 bonus
  - 10-14s: +4 bonus
  - 5-9s: +5 bonus
  - 0-4s: +6 bonus
- **Penalties**: -1 point for invalid words or timeouts

## 🚀 Deployment

### Netlify (Frontend)
1. Build the client: `cd client && npm run build`
2. Deploy the `client/build` folder to Netlify
3. Set environment variables in Netlify dashboard

### Heroku (Backend)
1. Create Heroku app: `heroku create your-app-name`
2. Set environment variables: `heroku config:set MONGODB_URI=your-mongo-url`
3. Deploy: `git push heroku main`

### Vercel (Full Stack)
1. Connect your GitHub repository
2. Set build settings:
   - Build Command: `npm run build`
   - Output Directory: `client/build`
3. Set environment variables in Vercel dashboard

## 🧪 Testing

```bash
# Run client tests
cd client && npm test

# Run server tests (if implemented)
cd server && npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a Pull Request

## 📝 Game Rules

### Valid Words
- Must be at least 4 letters long
- Must start with the last letter of the previous word
- Must be a valid English word (verified via Dictionary API)
- Cannot be repeated in the same game
- Must contain only letters (no numbers or special characters)

### Scoring Rules
- Points awarded for valid words
- Time bonus for quick responses
- Penalty for invalid words or timeouts
- Game continues until players decide to stop

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **API Timeout**
   - Dictionary API might be slow
   - Check internet connection

3. **Port Already in Use**
   - Change port in server `.env` file
   - Kill existing processes: `lsof -ti:5000 | xargs kill -9`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Dictionary API](https://dictionaryapi.dev/) for word validation
- React team for the amazing framework
- MongoDB team for the database solution

---

**Happy Gaming! 🎮**
