const choices = document.querySelectorAll('.choice-btn');
const playerIcon = document.getElementById('playerIcon');
const computerIcon = document.getElementById('computerIcon');
const resultText = document.getElementById('resultText');
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');
const pvpInstructions = document.getElementById('pvpInstructions');
const pvcChoices = document.getElementById('pvcChoices');
const p2Label = document.getElementById('p2Label');

let playerScore = 0;
let computerScore = 0;
let gameMode = 'pvc';
let p1Choice = null;
let p2Choice = null;

const iconMap = {
    rock: 'fa-hand-fist',
    paper: 'fa-hand',
    scissors: 'fa-hand-scissors'
};

const winMap = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
};

function determineWinner(c1, c2) {
    if (c1 === c2) return 'tie';
    return winMap[c1] === c2 ? 'p1' : 'p2';
}

function updateIcon(element, choice) {
    element.className = `fas ${iconMap[choice]} choice-icon-large fade-in`;
}

function processResult(p1c, p2c) {
    updateIcon(playerIcon, p1c);
    updateIcon(computerIcon, p2c);

    const winner = determineWinner(p1c, p2c);
    if (winner === 'tie') {
        resultText.innerText = "It's a Tie! 🤝";
        resultText.style.color = 'var(--text-color)';
    } else if (winner === 'p1') {
        resultText.innerText = gameMode === 'pvc' ? "You Win! 🎉" : "Player 1 Wins! 🎉";
        resultText.style.color = 'var(--primary-color)';
        playerScore++;
    } else {
        resultText.innerText = gameMode === 'pvc' ? "CPU Wins! 🤖" : "Player 2 Wins! 🎉";
        resultText.style.color = 'var(--accent-color)';
        computerScore++;
    }

    playerScoreEl.innerText = playerScore;
    computerScoreEl.innerText = computerScore;
}

// PVC Logic
choices.forEach(btn => {
    btn.addEventListener('click', () => {
        if (gameMode !== 'pvc') return;
        const p1 = btn.dataset.choice;
        const options = ['rock', 'paper', 'scissors'];
        const p2 = options[Math.floor(Math.random() * 3)];
        processResult(p1, p2);
    });
});

// PVP Logic
window.addEventListener('keydown', (e) => {
    if (gameMode !== 'pvp') return;

    const key = e.key.toLowerCase();

    // Player 1: A, S, D
    if (key === 'a') p1Choice = 'rock';
    if (key === 's') p1Choice = 'paper';
    if (key === 'd') p1Choice = 'scissors';

    // Player 2: J, K, L
    if (key === 'j') p2Choice = 'rock';
    if (key === 'k') p2Choice = 'paper';
    if (key === 'l') p2Choice = 'scissors';

    if (p1Choice && p2Choice) {
        processResult(p1Choice, p2Choice);
        p1Choice = null;
        p2Choice = null;
    } else if (p1Choice) {
        resultText.innerText = "P1 Ready! Waiting for P2...";
        resultText.style.color = 'var(--primary-color)';
    } else if (p2Choice) {
        resultText.innerText = "P2 Ready! Waiting for P1...";
        resultText.style.color = 'var(--accent-color)';
    }
});

// Mode Switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;

        // Reset state
        playerScore = 0;
        computerScore = 0;
        playerScoreEl.innerText = '0';
        computerScoreEl.innerText = '0';
        resultText.innerText = 'Pick one!';
        playerIcon.className = 'choice-icon-large';
        computerIcon.className = 'choice-icon-large';
        p1Choice = null;
        p2Choice = null;

        if (gameMode === 'pvp') {
            pvpInstructions.style.display = 'flex';
            pvcChoices.style.display = 'none';
            p2Label.innerText = 'PLAYER 2';
            resultText.innerText = 'Both players press keys!';
        } else {
            pvpInstructions.style.display = 'none';
            pvcChoices.style.display = 'flex';
            p2Label.innerText = 'CPU';
        }
    });
});

resetBtn.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.innerText = '0';
    computerScoreEl.innerText = '0';
    resultText.innerText = gameMode === 'pvc' ? 'Pick one!' : 'Both players press keys!';
    playerIcon.className = 'choice-icon-large';
    computerIcon.className = 'choice-icon-large';
    p1Choice = null;
    p2Choice = null;
});
