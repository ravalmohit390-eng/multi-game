const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let currentPlayer = "X";
let gameMode = "pvc"; // Default vs computer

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

function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    if (gameMode === "pvc" && currentPlayer === "O") {
        return;
    }

    makeMove(clickedCellIndex, currentPlayer);

    if (gameActive && gameMode === "pvc") {
        statusDisplay.innerText = "Computer is thinking...";
        setTimeout(computerMove, 600);
    }
}

function makeMove(index, player) {
    gameState[index] = player;
    cells[index].innerText = player;
    cells[index].classList.add(player.toLowerCase());

    checkResult();
}

function computerMove() {
    if (!gameActive) return;

    // 1. Try to win
    let move = findBestMove("O");
    // 2. Try to block player
    if (move === null) move = findBestMove("X");
    // 3. Take center
    if (move === null && gameState[4] === "") move = 4;
    // 4. Random move
    if (move === null) {
        const emptyIndices = gameState.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
        if (emptyIndices.length > 0) {
            move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        }
    }

    if (move !== null) {
        makeMove(move, "O");
        if (gameActive) {
            statusDisplay.innerText = "Your Turn (X)";
        }
    }
}

function findBestMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        const vals = [gameState[a], gameState[b], gameState[c]];
        const playerCount = vals.filter(v => v === player).length;
        const emptyCount = vals.filter(v => v === "").length;

        if (playerCount === 2 && emptyCount === 1) {
            if (gameState[a] === "") return a;
            if (gameState[b] === "") return b;
            if (gameState[c] === "") return c;
        }
    }
    return null;
}

function checkResult() {
    let roundWon = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        let winnerText = currentPlayer === "X" ? "Player 1 (X) Won! 🎉" : "Player 2 (O) Won! 🎉";
        if (gameMode === "pvc" && currentPlayer === "O") winnerText = "Computer Won! 🤖";
        statusDisplay.innerText = winnerText;
        gameActive = false;
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerText = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatusColor();

    if (gameActive && gameMode === "pvp") {
        statusDisplay.innerText = `Player ${currentPlayer === 'X' ? '1' : '2'}'s Turn (${currentPlayer})`;
    }
}

function updateStatusColor() {
    statusDisplay.classList.remove('x-turn', 'o-turn');
    if (gameActive) {
        statusDisplay.classList.add(currentPlayer === 'X' ? 'x-turn' : 'o-turn');
    }
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerText = gameMode === "pvc" ? "Your Turn (X)" : "Player 1's Turn (X)";
    updateStatusColor();
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;
        handleRestartGame();
    });
});

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', handleRestartGame);

// Initialize game
handleRestartGame();
