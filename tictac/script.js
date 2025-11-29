// Game State
let gameState = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    isGameActive: true,
    scores: {
        X: 0,
        O: 0
    },
    playerNames: {
        X: 'Player X',
        O: 'Player O'
    },
    avatars: {
        X: null,
        O: null
    },
    soundEnabled: true,
    theme: 'dark',
    gameMode: 'pvp',
    timer: {
        start: null,
        elapsed: 0
    },
    stats: {
        totalGames: 0,
        xWins: 0,
        oWins: 0,
        draws: 0,
        currentStreak: { player: null, count: 0 },
        longestStreak: { player: null, count: 0 },
        fastestWin: null
    },
    history: []
};

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Line coordinates for winning animations
const lineCoordinates = {
    0: { x1: 50, y1: 50, x2: 250, y2: 50 },
    1: { x1: 50, y1: 150, x2: 250, y2: 150 },
    2: { x1: 50, y1: 250, x2: 250, y2: 250 },
    3: { x1: 50, y1: 50, x2: 50, y2: 250 },
    4: { x1: 150, y1: 50, x2: 150, y2: 250 },
    5: { x1: 250, y1: 50, x2: 250, y2: 250 },
    6: { x1: 50, y1: 50, x2: 250, y2: 250 },
    7: { x1: 250, y1: 50, x2: 50, y2: 250 }
};

// DOM Elements
const cells = document.querySelectorAll('.cell');
const gameStatus = document.getElementById('gameStatus');
const restartBtn = document.getElementById('restartBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const winModal = document.getElementById('winModal');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalPlayAgain = document.getElementById('modalPlayAgain');
const winningLine = document.getElementById('winningLine');
const playerXCard = document.querySelector('.player-x');
const playerOCard = document.querySelector('.player-o');

// Welcome Modal Elements
const welcomeModal = document.getElementById('welcomeModal');
const modeSelection = document.getElementById('modeSelection');
const nameInputContainer = document.getElementById('nameInputContainer');
const welcomeMessage = document.getElementById('welcomeMessage');
const playerXNameInput = document.getElementById('playerXName');
const playerONameInput = document.getElementById('playerOName');
const startGameBtn = document.getElementById('startGameBtn');
const playerXNameDisplay = document.getElementById('playerXNameDisplay');
const playerONameDisplay = document.getElementById('playerONameDisplay');
const playerXLabel = document.getElementById('playerXLabel');
const playerOLabel = document.getElementById('playerOLabel');
const playerOGroup = document.getElementById('playerOGroup');
const backToModeBtn = document.getElementById('backToModeBtn');
const modeSelectBtns = document.querySelectorAll('.mode-select-btn');

// Camera Elements
const cameraXBtn = document.getElementById('cameraXBtn');
const cameraOBtn = document.getElementById('cameraOBtn');
const cameraModal = document.getElementById('cameraModal');
const cameraVideo = document.getElementById('cameraVideo');
const cameraCanvas = document.getElementById('cameraCanvas');
const captureBtn = document.getElementById('captureBtn');
const closeCameraBtn = document.getElementById('closeCameraBtn');
const avatarXPreview = document.getElementById('avatarXPreview');
const avatarOPreview = document.getElementById('avatarOPreview');
const playerXIcon = document.getElementById('playerXIcon');
const playerOIcon = document.getElementById('playerOIcon');

// Extra Features Elements
const themeToggle = document.getElementById('themeToggle');
const soundToggle = document.getElementById('soundToggle');
const statsBtn = document.getElementById('statsBtn');
const historyBtn = document.getElementById('historyBtn');
const statsModal = document.getElementById('statsModal');
const historyModal = document.getElementById('historyModal');
const closeStatsBtn = document.getElementById('closeStatsBtn');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const timerText = document.getElementById('timerText');
const streakBadge = document.getElementById('streakBadge');
const streakCount = document.getElementById('streakCount');

// State variables
let currentCameraPlayer = null;
let cameraStream = null;
let timerInterval = null;

// Sound Effects
const sounds = {
    move: () => playTone(200, 0.1),
    win: () => playTone(523, 0.3),
    draw: () => playTone(330, 0.2),
    click: () => playTone(440, 0.05)
};

function playTone(frequency, duration) {
    if (!gameState.soundEnabled) return;

    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Initialize game
function init() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    restartBtn.addEventListener('click', restartGame);
    resetScoreBtn.addEventListener('click', resetScore);
    modalPlayAgain.addEventListener('click', () => {
        hideModal();
        restartGame();
    });

    // Mode selection handlers
    modeSelectBtns.forEach(btn => {
        btn.addEventListener('click', handleModeSelection);
    });

    if (backToModeBtn) {
        backToModeBtn.addEventListener('click', showModeSelection);
    }

    // Welcome modal handlers
    startGameBtn.addEventListener('click', handleStartGame);
    playerXNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            if (gameState.gameMode === 'pvp') {
                playerONameInput.focus();
            } else {
                handleStartGame();
            }
        }
    });
    playerONameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleStartGame();
        }
    });

    // Camera handlers
    if (cameraXBtn) cameraXBtn.addEventListener('click', () => openCamera('X'));
    if (cameraOBtn) cameraOBtn.addEventListener('click', () => openCamera('O'));
    if (captureBtn) captureBtn.addEventListener('click', capturePhoto);
    if (closeCameraBtn) closeCameraBtn.addEventListener('click', closeCamera);

    // Extra features handlers
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            sounds.click();
            gameState.theme = gameState.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('tictactoe_theme', gameState.theme);
        });
    }

    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            gameState.soundEnabled = !gameState.soundEnabled;
            soundToggle.classList.toggle('muted', !gameState.soundEnabled);
            localStorage.setItem('tictactoe_sound', gameState.soundEnabled);
            if (gameState.soundEnabled) sounds.click();
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            sounds.click();
            displayStats();
            statsModal.classList.add('show');
        });
    }

    if (closeStatsBtn) {
        closeStatsBtn.addEventListener('click', () => {
            sounds.click();
            statsModal.classList.remove('show');
        });
    }

    if (historyBtn) {
        historyBtn.addEventListener('click', () => {
            sounds.click();
            displayHistory();
            historyModal.classList.add('show');
        });
    }

    if (closeHistoryBtn) {
        closeHistoryBtn.addEventListener('click', () => {
            sounds.click();
            historyModal.classList.remove('show');
        });
    }

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            if (confirm('Clear all game history?')) {
                gameState.history = [];
                saveHistory();
                displayHistory();
                sounds.click();
            }
        });
    }

    updatePlayerIndicator();
    loadScores();
    loadPlayerNames();
    loadAvatars();
    loadStats();
    loadHistory();

    // Load sound preference
    const savedSound = localStorage.getItem('tictactoe_sound');
    if (savedSound !== null) {
        gameState.soundEnabled = savedSound === 'true';
        if (soundToggle) soundToggle.classList.toggle('muted', !gameState.soundEnabled);
    }
}

// Game Mode Selection
function handleModeSelection(e) {
    const mode = e.currentTarget.dataset.mode;
    gameState.gameMode = mode;

    // Hide mode selection, show name inputs
    if (modeSelection) modeSelection.style.display = 'none';
    if (nameInputContainer) nameInputContainer.style.display = 'flex';
    if (startGameBtn) startGameBtn.style.display = 'flex';

    if (mode === 'ai') {
        if (welcomeMessage) welcomeMessage.textContent = 'Enter your name';
        if (playerXLabel) playerXLabel.textContent = 'Your Name';
        if (playerXNameInput) playerXNameInput.placeholder = 'Enter your name';
        if (playerOGroup) playerOGroup.style.display = 'none';
        gameState.playerNames.O = 'Computer';
    } else {
        if (welcomeMessage) welcomeMessage.textContent = 'Enter your names and optionally take profile photos';
        if (playerXLabel) playerXLabel.textContent = 'Player X Name';
        if (playerXNameInput) playerXNameInput.placeholder = 'Enter Player X name';
        if (playerOGroup) playerOGroup.style.display = 'flex';
    }

    sounds.click();
}

function showModeSelection() {
    if (modeSelection) modeSelection.style.display = 'grid';
    if (nameInputContainer) nameInputContainer.style.display = 'none';
    if (startGameBtn) startGameBtn.style.display = 'none';
    if (welcomeMessage) welcomeMessage.textContent = 'Choose your game mode';
    sounds.click();
}

// Camera Functions
async function openCamera(player) {
    currentCameraPlayer = player;

    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false
        });

        cameraVideo.srcObject = cameraStream;
        cameraModal.classList.add('show');
    } catch (error) {
        console.error('Camera access denied:', error);
        alert('Camera access is required to take a photo. Please allow camera access in your browser settings.');
    }
}

function capturePhoto() {
    if (!cameraStream || !currentCameraPlayer) return;

    const context = cameraCanvas.getContext('2d');
    cameraCanvas.width = cameraVideo.videoWidth;
    cameraCanvas.height = cameraVideo.videoHeight;

    context.drawImage(cameraVideo, 0, 0);
    const photoData = cameraCanvas.toDataURL('image/jpeg', 0.8);

    gameState.avatars[currentCameraPlayer] = photoData;
    saveAvatars();
    updateAvatarPreview(currentCameraPlayer, photoData);
    closeCamera();
}

function closeCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    cameraVideo.srcObject = null;
    cameraModal.classList.remove('show');
    currentCameraPlayer = null;
}

function updateAvatarPreview(player, photoData) {
    const preview = player === 'X' ? avatarXPreview : avatarOPreview;
    const icon = player === 'X' ? playerXIcon : playerOIcon;

    preview.innerHTML = `
        <img src="${photoData}" alt="Player ${player} Avatar">
        <button class="remove-avatar" onclick="removeAvatar('${player}')">×</button>
    `;
    preview.classList.add('has-image');

    if (photoData) {
        icon.innerHTML = `<img src="${photoData}" alt="Player ${player}">`;
        icon.classList.add('has-avatar');
        icon.setAttribute('data-letter', player);
    }
}

function removeAvatar(player) {
    gameState.avatars[player] = null;
    saveAvatars();

    const preview = player === 'X' ? avatarXPreview : avatarOPreview;
    const icon = player === 'X' ? playerXIcon : playerOIcon;

    preview.innerHTML = '';
    preview.classList.remove('has-image');

    icon.innerHTML = player;
    icon.classList.remove('has-avatar');
    icon.removeAttribute('data-letter');
}

function saveAvatars() {
    localStorage.setItem('tictactoe_avatars', JSON.stringify(gameState.avatars));
}

function loadAvatars() {
    const savedAvatars = localStorage.getItem('tictactoe_avatars');
    if (savedAvatars) {
        gameState.avatars = JSON.parse(savedAvatars);

        if (gameState.avatars.X) {
            updateAvatarPreview('X', gameState.avatars.X);
        }
        if (gameState.avatars.O) {
            updateAvatarPreview('O', gameState.avatars.O);
        }
    }
}

// Timer Functions
function startTimer() {
    gameState.timer.start = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    if (gameState.timer.start) {
        gameState.timer.elapsed = Date.now() - gameState.timer.start;
    }
}

function updateTimer() {
    if (!gameState.timer.start) return;
    const elapsed = Math.floor((Date.now() - gameState.timer.start) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    if (timerText) {
        timerText.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

function resetTimer() {
    stopTimer();
    gameState.timer.start = null;
    gameState.timer.elapsed = 0;
    if (timerText) timerText.textContent = '00:00';
}

// Statistics Functions
function updateStats(result) {
    gameState.stats.totalGames++;

    if (result === 'X') {
        gameState.stats.xWins++;
        updateStreak('X');
    } else if (result === 'O') {
        gameState.stats.oWins++;
        updateStreak('O');
    } else {
        gameState.stats.draws++;
        resetStreak();
    }

    if (result !== 'draw' && gameState.timer.elapsed) {
        if (!gameState.stats.fastestWin || gameState.timer.elapsed < gameState.stats.fastestWin) {
            gameState.stats.fastestWin = gameState.timer.elapsed;
        }
    }

    saveStats();
}

function updateStreak(player) {
    if (gameState.stats.currentStreak.player === player) {
        gameState.stats.currentStreak.count++;
    } else {
        gameState.stats.currentStreak = { player, count: 1 };
    }

    if (gameState.stats.currentStreak.count > gameState.stats.longestStreak.count) {
        gameState.stats.longestStreak = { ...gameState.stats.currentStreak };
    }
}

function resetStreak() {
    gameState.stats.currentStreak = { player: null, count: 0 };
}

function saveStats() {
    localStorage.setItem('tictactoe_stats', JSON.stringify(gameState.stats));
}

function loadStats() {
    const saved = localStorage.getItem('tictactoe_stats');
    if (saved) {
        gameState.stats = JSON.parse(saved);
    }
}

function displayStats() {
    document.getElementById('statTotalGames').textContent = gameState.stats.totalGames;
    document.getElementById('statXWins').textContent = gameState.stats.xWins;
    document.getElementById('statOWins').textContent = gameState.stats.oWins;
    document.getElementById('statDraws').textContent = gameState.stats.draws;

    const currentStreakText = gameState.stats.currentStreak.count > 0
        ? `${gameState.stats.currentStreak.player} (${gameState.stats.currentStreak.count})`
        : '-';
    document.getElementById('statCurrentStreak').textContent = currentStreakText;

    const longestStreakText = gameState.stats.longestStreak.count > 0
        ? `${gameState.stats.longestStreak.player} (${gameState.stats.longestStreak.count})`
        : '-';
    document.getElementById('statLongestStreak').textContent = longestStreakText;

    const fastestWinText = gameState.stats.fastestWin
        ? `${Math.floor(gameState.stats.fastestWin / 1000)}s`
        : '-';
    document.getElementById('statFastestWin').textContent = fastestWinText;

    const totalDecisive = gameState.stats.xWins + gameState.stats.oWins;
    const winRate = gameState.stats.totalGames > 0
        ? Math.round((totalDecisive / gameState.stats.totalGames) * 100)
        : 0;
    document.getElementById('statWinRate').textContent = `${winRate}%`;
}

// Game History
function addToHistory(result, duration) {
    const historyItem = {
        result,
        duration,
        timestamp: new Date().toLocaleString(),
        playerX: gameState.playerNames.X,
        playerO: gameState.playerNames.O
    };

    gameState.history.unshift(historyItem);
    if (gameState.history.length > 10) {
        gameState.history = gameState.history.slice(0, 10);
    }

    saveHistory();
}

function saveHistory() {
    localStorage.setItem('tictactoe_history', JSON.stringify(gameState.history));
}

function loadHistory() {
    const saved = localStorage.getItem('tictactoe_history');
    if (saved) {
        gameState.history = JSON.parse(saved);
    }
}

function displayHistory() {
    const historyList = document.getElementById('historyList');

    if (gameState.history.length === 0) {
        historyList.innerHTML = '<p class="empty-message">No games played yet</p>';
        return;
    }

    historyList.innerHTML = gameState.history.map(item => `
        <div class="history-item">
            <div class="history-item-info">
                <div class="history-item-result">${item.result === 'draw' ? 'Draw' : item.result + ' Won'}</div>
                <div class="history-item-time">${item.timestamp} • ${Math.floor(item.duration / 1000)}s</div>
            </div>
        </div>
    `).join('');
}

// AI Opponent (Minimax Algorithm)
function makeAIMove() {
    if (gameState.gameMode !== 'ai' || gameState.currentPlayer !== 'O' || !gameState.isGameActive) {
        return;
    }

    setTimeout(() => {
        const bestMove = getBestMove();
        if (bestMove !== -1) {
            const cell = cells[bestMove];
            updateCell(cell, bestMove);
            sounds.move();
            checkResult();
        }
    }, 500);
}

function getBestMove() {
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
        if (gameState.board[i] === '') {
            gameState.board[i] = 'O';
            const score = minimax(gameState.board, 0, false);
            gameState.board[i] = '';

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

function minimax(board, depth, isMaximizing) {
    const winner = checkWinner(board);

    if (winner === 'O') return 10 - depth;
    if (winner === 'X') return depth - 10;
    if (!board.includes('')) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                const score = minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                const score = minimax(board, depth + 1, true);
                board[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(board) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

// Player Name Functions
function handleStartGame() {
    const nameX = playerXNameInput.value.trim();
    const nameO = gameState.gameMode === 'ai' ? 'Computer' : playerONameInput.value.trim();

    gameState.playerNames.X = nameX || 'Player X';
    gameState.playerNames.O = nameO || (gameState.gameMode === 'ai' ? 'Computer' : 'Player O');

    updatePlayerNameDisplays();
    savePlayerNames();

    welcomeModal.classList.remove('show');
}

function updatePlayerNameDisplays() {
    if (playerXNameDisplay) playerXNameDisplay.textContent = gameState.playerNames.X;
    if (playerONameDisplay) playerONameDisplay.textContent = gameState.playerNames.O;
    updatePlayerIndicator();
}

function savePlayerNames() {
    localStorage.setItem('tictactoe_names', JSON.stringify(gameState.playerNames));
}

function loadPlayerNames() {
    const savedNames = localStorage.getItem('tictactoe_names');
    if (savedNames) {
        gameState.playerNames = JSON.parse(savedNames);
        if (playerXNameInput) playerXNameInput.value = gameState.playerNames.X !== 'Player X' ? gameState.playerNames.X : '';
        if (playerONameInput) playerONameInput.value = gameState.playerNames.O !== 'Player O' && gameState.playerNames.O !== 'Computer' ? gameState.playerNames.O : '';
        updatePlayerNameDisplays();
    }
}

// Game Logic
function handleCellClick(event) {
    const cell = event.target;
    const cellIndex = parseInt(cell.getAttribute('data-cell-index'));

    if (gameState.board[cellIndex] !== '' || !gameState.isGameActive) {
        return;
    }

    // Start timer on first move
    if (!gameState.timer.start) {
        startTimer();
    }

    updateCell(cell, cellIndex);
    sounds.move();
    checkResult();
}

function updateCell(cell, index) {
    gameState.board[index] = gameState.currentPlayer;
    cell.textContent = gameState.currentPlayer;
    cell.classList.add(gameState.currentPlayer.toLowerCase());
    cell.classList.add('taken');

    cell.style.animation = 'none';
    setTimeout(() => {
        cell.style.animation = '';
    }, 10);
}

function checkResult() {
    let roundWon = false;
    let winningCombination = null;
    let winningLineIndex = null;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        const cellA = gameState.board[a];
        const cellB = gameState.board[b];
        const cellC = gameState.board[c];

        if (cellA === '' || cellB === '' || cellC === '') {
            continue;
        }

        if (cellA === cellB && cellB === cellC) {
            roundWon = true;
            winningCombination = [a, b, c];
            winningLineIndex = i;
            break;
        }
    }

    if (roundWon) {
        handleWin(winningCombination, winningLineIndex);
        return;
    }

    if (!gameState.board.includes('')) {
        handleDraw();
        return;
    }

    changePlayer();

    // Trigger AI move if in AI mode
    if (gameState.gameMode === 'ai' && gameState.currentPlayer === 'O') {
        makeAIMove();
    }
}

function handleWin(combination, lineIndex) {
    gameState.isGameActive = false;
    stopTimer();

    gameState.scores[gameState.currentPlayer]++;
    updateScoreDisplay();
    saveScores();

    // Update stats and history
    updateStats(gameState.currentPlayer);
    addToHistory(gameState.currentPlayer, gameState.timer.elapsed);

    combination.forEach(index => {
        cells[index].classList.add('winning');
    });

    drawWinningLine(lineIndex);
    sounds.win();

    setTimeout(() => {
        showWinModal(gameState.currentPlayer);
    }, 800);
}

function handleDraw() {
    gameState.isGameActive = false;
    stopTimer();

    // Update stats and history
    updateStats('draw');
    addToHistory('draw', gameState.timer.elapsed);

    sounds.draw();

    setTimeout(() => {
        showDrawModal();
    }, 500);
}

function drawWinningLine(lineIndex) {
    const coords = lineCoordinates[lineIndex];
    const line = winningLine.querySelector('line');

    line.setAttribute('x1', coords.x1);
    line.setAttribute('y1', coords.y1);
    line.setAttribute('x2', coords.x2);
    line.setAttribute('y2', coords.y2);

    winningLine.classList.add('show');
}

function changePlayer() {
    gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    updatePlayerIndicator();
}

function updatePlayerIndicator() {
    const currentName = gameState.playerNames[gameState.currentPlayer];
    if (currentPlayerDisplay) currentPlayerDisplay.textContent = currentName;

    if (gameState.currentPlayer === 'X') {
        if (playerXCard) playerXCard.classList.add('active');
        if (playerOCard) playerOCard.classList.remove('active');
    } else {
        if (playerOCard) playerOCard.classList.add('active');
        if (playerXCard) playerXCard.classList.remove('active');
    }
}

function updateScoreDisplay() {
    if (scoreXDisplay) scoreXDisplay.textContent = `Score: ${gameState.scores.X}`;
    if (scoreODisplay) scoreODisplay.textContent = `Score: ${gameState.scores.O}`;
}

function saveScores() {
    localStorage.setItem('tictactoe_scores', JSON.stringify(gameState.scores));
}

function loadScores() {
    const savedScores = localStorage.getItem('tictactoe_scores');
    if (savedScores) {
        gameState.scores = JSON.parse(savedScores);
        updateScoreDisplay();
    }
}

function resetScore() {
    gameState.scores = { X: 0, O: 0 };
    updateScoreDisplay();
    saveScores();

    if (resetScoreBtn) {
        resetScoreBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            resetScoreBtn.style.transform = '';
        }, 100);
    }
}

function restartGame() {
    gameState.board = ['', '', '', '', '', '', '', '', ''];
    gameState.currentPlayer = 'X';
    gameState.isGameActive = true;

    resetTimer();

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'taken', 'winning');
    });

    if (winningLine) winningLine.classList.remove('show');
    updatePlayerIndicator();

    if (restartBtn) {
        restartBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            restartBtn.style.transform = '';
        }, 100);
    }
}

function showWinModal(winner) {
    const winnerName = gameState.playerNames[winner];
    if (modalIcon) modalIcon.textContent = winner;
    if (modalIcon) modalIcon.className = 'modal-icon winner';
    if (modalTitle) modalTitle.textContent = `${winnerName} Wins! 🎉`;
    if (modalMessage) modalMessage.textContent = `Congratulations! You've won this round.`;

    // Show streak badge if applicable
    if (gameState.stats.currentStreak.count >= 3 && streakBadge && streakCount) {
        streakCount.textContent = gameState.stats.currentStreak.count;
        streakBadge.style.display = 'block';
    } else if (streakBadge) {
        streakBadge.style.display = 'none';
    }

    if (winModal) winModal.classList.add('show');
    createConfetti();
}

function showDrawModal() {
    if (modalIcon) modalIcon.textContent = '🤝';
    if (modalIcon) modalIcon.className = 'modal-icon draw';
    if (modalTitle) modalTitle.textContent = "It's a Draw!";
    if (modalMessage) modalMessage.textContent = "Well played! Try again for a winner.";
    if (streakBadge) streakBadge.style.display = 'none';
    if (winModal) winModal.classList.add('show');
}

function hideModal() {
    if (winModal) winModal.classList.remove('show');
}

function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';

        document.body.appendChild(confetti);

        const duration = Math.random() * 3 + 2;
        const xMovement = (Math.random() - 0.5) * 200;

        confetti.animate([
            {
                transform: 'translateY(0) translateX(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 10}px) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (!gameState.isGameActive) return;

    const keyMap = {
        '1': 0, '2': 1, '3': 2,
        '4': 3, '5': 4, '6': 5,
        '7': 6, '8': 7, '9': 8
    };

    if (keyMap.hasOwnProperty(e.key)) {
        const cellIndex = keyMap[e.key];
        const cell = cells[cellIndex];

        if (gameState.board[cellIndex] === '') {
            if (!gameState.timer.start) {
                startTimer();
            }
            updateCell(cell, cellIndex);
            sounds.move();
            checkResult();
        }
    }
});

// Close modals on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (winModal && winModal.classList.contains('show')) {
            hideModal();
        }
        if (cameraModal && cameraModal.classList.contains('show')) {
            closeCamera();
        }
        if (statsModal && statsModal.classList.contains('show')) {
            statsModal.classList.remove('show');
        }
        if (historyModal && historyModal.classList.contains('show')) {
            historyModal.classList.remove('show');
        }
    }
});

// Close modals on background click
if (winModal) {
    winModal.addEventListener('click', (e) => {
        if (e.target === winModal) {
            hideModal();
        }
    });
}

if (cameraModal) {
    cameraModal.addEventListener('click', (e) => {
        if (e.target === cameraModal) {
            closeCamera();
        }
    });
}

if (statsModal) {
    statsModal.addEventListener('click', (e) => {
        if (e.target === statsModal) {
            statsModal.classList.remove('show');
        }
    });
}

if (historyModal) {
    historyModal.addEventListener('click', (e) => {
        if (e.target === historyModal) {
            historyModal.classList.remove('show');
        }
    });
}

// Initialize the game when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
