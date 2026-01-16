document.addEventListener('DOMContentLoaded', () => {
    // Game constants
    const BOARD_SIZE = 4; // 4x4 grid = 16 cards (8 pairs)
    const SYMBOLS = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍓', '🍑', '🍍']; // 8 different symbols
    
    // Game state variables
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let timer = 0;
    let timerInterval = null;
    let gameStarted = false;

    // DOM elements
    const gameBoard = document.getElementById('game-board');
    const moveCountElement = document.getElementById('move-count');
    const timerElement = document.getElementById('timer');
    const restartBtn = document.getElementById('restart-btn');
    const winMessage = document.getElementById('win-message');
    const winMovesElement = document.getElementById('win-moves');
    const winTimeElement = document.getElementById('win-time');

    // Initialize the game
    function initGame() {
        // Reset game state
        cards = [];
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        timer = 0;
        gameStarted = false;
        
        // Clear the game board
        gameBoard.innerHTML = '';
        
        // Update UI
        moveCountElement.textContent = moves;
        timerElement.textContent = timer;
        winMessage.classList.add('hidden');
        
        // Stop any existing timer
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
        
        // Create card pairs
        let cardValues = [...SYMBOLS, ...SYMBOLS]; // Duplicate symbols for pairs
        shuffleArray(cardValues);
        
        // Create card elements
        cardValues.forEach((value, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.value = value;
            card.dataset.index = index;
            
            // Create front and back faces
            const frontFace = document.createElement('div');
            frontFace.className = 'card-face card-front';
            frontFace.textContent = value;
            
            const backFace = document.createElement('div');
            backFace.className = 'card-face card-back';
            backFace.textContent = '?';
            
            card.appendChild(frontFace);
            card.appendChild(backFace);
            
            // Add event listener
            card.addEventListener('click', () => flipCard(card));
            
            gameBoard.appendChild(card);
            cards.push({
                element: card,
                value: value,
                isFlipped: false,
                isMatched: false
            });
        });
    }

    // Shuffle array using Fisher-Yates algorithm
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Flip a card
    function flipCard(card) {
        // Don't allow flipping if:
        // - Card is already flipped
        // - Card is already matched
        // - Two cards are already flipped
        // - Game hasn't started yet
        if (
            card.classList.contains('flipped') || 
            card.classList.contains('matched') ||
            flippedCards.length === 2 ||
            card.isMatched
        ) {
            return;
        }

        // Start timer on first move
        if (!gameStarted) {
            startTimer();
            gameStarted = true;
        }

        // Flip the card
        card.classList.add('flipped');
        flippedCards.push(card);

        // Check for match when two cards are flipped
        if (flippedCards.length === 2) {
            moves++;
            moveCountElement.textContent = moves;

            const card1 = flippedCards[0];
            const card2 = flippedCards[1];

            // Check if cards match
            if (card1.dataset.value === card2.dataset.value) {
                // Match found
                setTimeout(() => {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    
                    // Update matched pairs count
                    matchedPairs++;
                    
                    // Check for win
                    if (matchedPairs === SYMBOLS.length) {
                        endGame();
                    }
                    
                    // Clear flipped cards
                    flippedCards = [];
                }, 500);
            } else {
                // No match - flip cards back after delay
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    flippedCards = [];
                }, 1000);
            }
        }
    }

    // Start the game timer
    function startTimer() {
        timerInterval = setInterval(() => {
            timer++;
            timerElement.textContent = timer;
        }, 1000);
    }

    // End the game
    function endGame() {
        clearInterval(timerInterval);
        
        // Show win message
        winMovesElement.textContent = moves;
        winTimeElement.textContent = timer;
        winMessage.classList.remove('hidden');
    }

    // Event listeners
    restartBtn.addEventListener('click', initGame);

    // Initialize the game
    initGame();
});