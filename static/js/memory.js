const board = document.getElementById('memoryBoard');
const movesEl = document.getElementById('moves');
const matchesEl = document.getElementById('matches');
const p1MatchesEl = document.getElementById('p1Matches');
const p2MatchesEl = document.getElementById('p2Matches');
const turnDisplay = document.getElementById('turnDisplay');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

const p2Stats = document.getElementById('p2Stats');
const soloMoves = document.getElementById('soloMoves');

const icons = [
    'fa-ghost', 'fa-ghost',
    'fa-dragon', 'fa-dragon',
    'fa-rocket', 'fa-rocket',
    'fa-bolt', 'fa-bolt',
    'fa-bomb', 'fa-bomb',
    'fa-star', 'fa-star',
    'fa-heart', 'fa-heart',
    'fa-gamepad', 'fa-gamepad'
];

let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let canFlip = true;
let gameMode = 'single';
let currentPlayer = 1;
let p1Matches = 0;
let p2Matches = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function updateTurnDisplay() {
    if (gameMode === 'pvp') {
        turnDisplay.innerText = `Player ${currentPlayer}'s Turn`;
        turnDisplay.className = `turn-indicator p${currentPlayer}-turn`;
    }
}

function init() {
    board.innerHTML = '';
    flippedCards = [];
    matchedCount = 0;
    moves = 0;
    p1Matches = 0;
    p2Matches = 0;
    currentPlayer = 1;
    canFlip = true;

    movesEl.innerText = moves;
    matchesEl.innerText = matchedCount;
    p1MatchesEl.innerText = p1Matches;
    p2MatchesEl.innerText = p2Matches;

    updateTurnDisplay();

    const shuffledIcons = shuffle([...icons]);

    shuffledIcons.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.icon = icon;
        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">
                <i class="fas ${icon}"></i>
            </div>
        `;
        card.addEventListener('click', () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (!canFlip || card.classList.contains('flipped') || flippedCards.includes(card)) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesEl.innerText = moves;
        checkMatch();
    }
}

function checkMatch() {
    canFlip = false;
    const [card1, card2] = flippedCards;

    if (card1.dataset.icon === card2.dataset.icon) {
        matchedCount++;
        matchesEl.innerText = matchedCount;

        if (gameMode === 'pvp') {
            if (currentPlayer === 1) {
                p1Matches++;
                p1MatchesEl.innerText = p1Matches;
            } else {
                p2Matches++;
                p2MatchesEl.innerText = p2Matches;
            }
        }

        flippedCards = [];
        canFlip = true;

        if (matchedCount === 8) {
            setTimeout(() => {
                let winMsg = `Game Over! Total moves: ${moves}`;
                if (gameMode === 'pvp') {
                    if (p1Matches > p2Matches) winMsg = `Player 1 Wins with ${p1Matches} matches! 🎉`;
                    else if (p2Matches > p1Matches) winMsg = `Player 2 Wins with ${p2Matches} matches! 🎉`;
                    else winMsg = `It's a Tie! Both found 4 matches. 🤝`;
                }
                alert(winMsg);
                init();
            }, 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];

            if (gameMode === 'pvp') {
                currentPlayer = currentPlayer === 1 ? 2 : 1;
                updateTurnDisplay();
            }

            canFlip = true;
        }, 1000);
    }
}

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;

        if (gameMode === 'pvp') {
            p2Stats.style.display = 'block';
            soloMoves.style.display = 'none';
            turnDisplay.style.display = 'block';
        } else {
            p2Stats.style.display = 'none';
            soloMoves.style.display = 'block';
            turnDisplay.style.display = 'none';
        }
        init();
    });
});

resetBtn.addEventListener('click', init);

init();
