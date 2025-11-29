# 🎮 Modern Tic Tac Toe

A stunning, feature-rich Tic Tac Toe game with beautiful animations, AI opponent, and camera integration for player avatars.

![Tic Tac Toe](https://img.shields.io/badge/Game-Tic%20Tac%20Toe-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎯 Core Gameplay
- **Player vs Player** - Play locally with a friend
- **You vs Computer** - Challenge an unbeatable AI opponent (Minimax algorithm)
- **Win/Draw Detection** - Automatic game result detection with animations
- **Score Tracking** - Persistent score tracking across sessions
- **Keyboard Support** - Play using number keys (1-9)

### 👤 Player Customization
- **Name Entry** - Personalized player names
- **Camera Integration** - Take profile photos using your webcam
- **Avatar Display** - Profile pictures shown throughout the game
- **Persistent Storage** - Names and avatars saved using localStorage

### 🎨 UI/UX Features
- **Glassmorphism Design** - Modern, premium aesthetic
- **Animated Background** - Dynamic floating orbs
- **Smooth Animations** - Micro-interactions and transitions
- **Confetti Effects** - Celebration animations on win
- **Responsive Design** - Works on all devices

### 🎵 Extra Features
- **Sound Effects** - Move, win, and draw sounds (Web Audio API)
- **Sound Toggle** - Enable/disable sound effects
- **Theme Toggle** - Light/Dark mode support (ready)
- **Game Timer** - Track game duration in MM:SS format
- **Statistics Dashboard** - Comprehensive game statistics
- **Game History** - Last 10 games saved with details
- **Winning Streaks** - Track consecutive wins with badge display

### 📊 Statistics Tracked
- Total games played
- X wins / O wins / Draws
- Current winning streak
- Longest winning streak
- Fastest win time
- Win rate percentage

### 🤖 AI Features
- **Minimax Algorithm** - Unbeatable AI opponent
- **Strategic Play** - Smart move selection
- **Thinking Delay** - 500ms delay for realistic gameplay

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- No additional dependencies required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/modern-tictactoe.git
   cd modern-tictactoe
   ```

2. **Open the game**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

3. **Play!**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or just double-click `index.html`

## 🎮 How to Play

1. **Choose Game Mode**
   - Select "Friend vs Friend" or "You vs Computer"

2. **Enter Names**
   - Type your name(s)
   - Optionally take profile photos using the camera button

3. **Start Playing**
   - Click cells to place X or O
   - Or use keyboard numbers 1-9
   - First to get 3 in a row wins!

4. **View Stats**
   - Click the stats button to see your performance
   - Check game history for past matches

## 🛠️ Tech Stack

- **HTML5** - Structure and semantics
- **CSS3** - Styling with custom properties and animations
- **Vanilla JavaScript** - Game logic and interactivity
- **Web APIs**:
  - `localStorage` - Data persistence
  - `getUserMedia` - Camera access
  - `Web Audio API` - Sound effects
  - `Canvas API` - Photo capture

## 📁 Project Structure

```
modern-tictactoe/
├── index.html          # Main HTML file
├── style.css           # Complete stylesheet
├── script.js           # Game logic and features
├── README.md           # This file
└── .gitignore         # Git ignore rules
```

## 🎨 Design Highlights

- **Color Palette**: Vibrant gradients (Purple, Pink, Blue)
- **Typography**: Inter & Outfit fonts from Google Fonts
- **Effects**: Glassmorphism, blur effects, smooth transitions
- **Animations**: Keyframe animations for all interactions
- **Responsive**: Mobile-first approach with breakpoints

## 🔧 Configuration

### LocalStorage Keys
The game uses the following localStorage keys:
- `tictactoe_scores` - Player scores
- `tictactoe_names` - Player names
- `tictactoe_avatars` - Player photos (base64)
- `tictactoe_stats` - Game statistics
- `tictactoe_history` - Game history
- `tictactoe_sound` - Sound preference
- `tictactoe_theme` - Theme preference

### Customization
You can customize colors by modifying CSS variables in `style.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    /* ... more variables */
}
```

## 🌟 Features in Detail

### AI Opponent
The AI uses the **Minimax algorithm** with alpha-beta pruning for optimal play:
- Evaluates all possible moves
- Chooses the best strategic position
- Unbeatable when playing optimally
- Includes depth-based scoring for faster wins

### Camera Integration
- Uses `getUserMedia` API for camera access
- Captures photos using Canvas API
- Stores as base64 JPEG in localStorage
- Displays in both modal and game UI
- Remove avatar option available

### Statistics System
- Tracks all game outcomes
- Calculates win rates and streaks
- Records fastest win times
- Maintains game history with timestamps
- Persistent across browser sessions

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)
- ⚠️ IE11 (not supported)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- Inspired by classic Tic Tac Toe
- Design influenced by modern web trends
- Fonts from [Google Fonts](https://fonts.google.com/)
- Icons from inline SVG

## 📸 Screenshots

### Welcome Screen
Choose between Friend vs Friend or You vs Computer mode.

### Game Board
Beautiful glassmorphism design with smooth animations.

### Statistics Dashboard
Track your performance with detailed statistics.

## 🎯 Future Enhancements

- [ ] Online multiplayer support
- [ ] Different board sizes (4x4, 5x5)
- [ ] Custom themes and color schemes
- [ ] Tournament mode
- [ ] Leaderboard system
- [ ] Sound effect customization
- [ ] Multiple AI difficulty levels

## 🐛 Known Issues

None currently! Report issues on the [GitHub Issues](https://github.com/YOUR_USERNAME/modern-tictactoe/issues) page.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Enjoy the game! 🎮✨**

Made with ❤️ and JavaScript
