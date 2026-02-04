const canvas = document.getElementById('snakeCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const score2Element = document.getElementById('score2');
const highScoreElement = document.getElementById('highScore');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

const p2ScoreBox = document.getElementById('p2ScoreBox');
const highScoreBox = document.getElementById('highScoreBox');
const singleControls = document.getElementById('singleControls');
const pvpControls = document.getElementById('pvpControls');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let gameMode = 'single';
let gameSpeed = 100;
let gameLoop;

// Snake 1
let snake1 = [{ x: 5, y: 10 }];
let dx1 = 1;
let dy1 = 0;
let nextDx1 = 1;
let nextDy1 = 0;
let score1 = 0;

// Snake 2
let snake2 = [{ x: 20, y: 15 }];
let dx2 = -1;
let dy2 = 0;
let nextDx2 = -1;
let nextDy2 = 0;
let score2 = 0;

let food = { x: 15, y: 15 };
let highScore = localStorage.getItem('snakeHighScore') || 0;
highScoreElement.textContent = highScore;

function init() {
    // Reset Player 1
    snake1 = [{ x: 5, y: 10 }];
    dx1 = 0; dy1 = 0; nextDx1 = 0; nextDy1 = 0;
    score1 = 0;
    scoreElement.textContent = score1;

    // Reset Player 2
    if (gameMode === 'pvp') {
        snake2 = [{ x: 20, y: 15 }];
        dx2 = 0; dy2 = 0; nextDx2 = 0; nextDy2 = 0;
        score2 = 0;
        score2Element.textContent = score2;
    }

    generateFood();

    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(draw, gameSpeed);
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    // Check collision with snakes
    const onSnake1 = snake1.some(p => p.x === food.x && p.y === food.y);
    const onSnake2 = gameMode === 'pvp' && snake2.some(p => p.x === food.x && p.y === food.y);
    if (onSnake1 || onSnake2) generateFood();
}

function draw() {
    update();

    const collision = checkGameOver();
    if (collision) {
        clearInterval(gameLoop);
        let msg = "Game Over!";
        if (gameMode === 'pvp') {
            if (collision === 'p1_hit') msg = "Player 2 Wins! (P1 Hit Something)";
            if (collision === 'p2_hit') msg = "Player 1 Wins! (P2 Hit Something)";
            if (collision === 'tie') msg = "It's a Tie! (Mutual Collision)";
        } else {
            msg = `Game Over! Score: ${score1}`;
        }
        setTimeout(() => {
            alert(msg);
            init();
        }, 10);
        return;
    }

    // Clear background
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake 1 (Blue)
    snake1.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? '#00f2fe' : '#4facfe';
        ctx.shadowBlur = index === 0 ? 15 : 0;
        ctx.shadowColor = '#00f2fe';
        ctx.fillRect(part.x * gridSize + 1, part.y * gridSize + 1, gridSize - 2, gridSize - 2);
    });

    // Draw snake 2 (Pink)
    if (gameMode === 'pvp') {
        snake2.forEach((part, index) => {
            ctx.fillStyle = index === 0 ? '#f093fb' : '#d291bc';
            ctx.shadowBlur = index === 0 ? 15 : 0;
            ctx.shadowColor = '#f093fb';
            ctx.fillRect(part.x * gridSize + 1, part.y * gridSize + 1, gridSize - 2, gridSize - 2);
        });
    }

    // Draw food
    ctx.fillStyle = '#ff4b2b';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff4b2b';
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
}

function update() {
    dx1 = nextDx1; dy1 = nextDy1;
    dx2 = nextDx2; dy2 = nextDy2;

    // Player 1 Move
    if (dx1 !== 0 || dy1 !== 0) {
        const head1 = { x: snake1[0].x + dx1, y: snake1[0].y + dy1 };
        snake1.unshift(head1);
        if (head1.x === food.x && head1.y === food.y) {
            score1 += 10;
            scoreElement.textContent = score1;
            if (score1 > highScore) {
                highScore = score1;
                highScoreElement.textContent = highScore;
                localStorage.setItem('snakeHighScore', highScore);
            }
            generateFood();
        } else {
            snake1.pop();
        }
    }

    // Player 2 Move
    if (gameMode === 'pvp' && (dx2 !== 0 || dy2 !== 0)) {
        const head2 = { x: snake2[0].x + dx2, y: snake2[0].y + dy2 };
        snake2.unshift(head2);
        if (head2.x === food.x && head2.y === food.y) {
            score2 += 10;
            score2Element.textContent = score2;
            generateFood();
        } else {
            snake2.pop();
        }
    }
}

function checkGameOver() {
    const h1 = snake1[0];
    const h2 = gameMode === 'pvp' ? snake2[0] : null;

    let p1Dead = false;
    let p2Dead = false;

    // P1 collisions
    if (h1.x < 0 || h1.x >= tileCount || h1.y < 0 || h1.y >= tileCount) p1Dead = true;
    for (let i = 1; i < snake1.length; i++) if (snake1[i].x === h1.x && snake1[i].y === h1.y) p1Dead = true;

    if (gameMode === 'pvp') {
        // P2 collisions
        if (h2.x < 0 || h2.x >= tileCount || h2.y < 0 || h2.y >= tileCount) p2Dead = true;
        for (let i = 1; i < snake2.length; i++) if (snake2[i].x === h2.x && snake2[i].y === h2.y) p2Dead = true;

        // Cross collisions
        snake2.forEach(p => { if (h1.x === p.x && h1.y === p.y) p1Dead = true; });
        snake1.forEach(p => { if (h2.x === p.x && h2.y === p.y) p2Dead = true; });

        if (h1.x === h2.x && h1.y === h2.y) return 'tie';
        if (p1Dead && p2Dead) return 'tie';
        if (p1Dead) return 'p1_hit';
        if (p2Dead) return 'p2_hit';
    } else {
        if (p1Dead) return 'p1_hit';
    }

    return null;
}

window.addEventListener('keydown', e => {
    switch (e.key) {
        // P1 Arrows
        case 'ArrowUp': if (dy1 !== 1) { nextDx1 = 0; nextDy1 = -1; } break;
        case 'ArrowDown': if (dy1 !== -1) { nextDx1 = 0; nextDy1 = 1; } break;
        case 'ArrowLeft': if (dx1 !== 1) { nextDx1 = -1; nextDy1 = 0; } break;
        case 'ArrowRight': if (dx1 !== -1) { nextDx1 = 1; nextDy1 = 0; } break;

        // P2/Single WASD
        case 'w':
        case 'W':
            if (gameMode === 'pvp') { if (dy2 !== 1) { nextDx2 = 0; nextDy2 = -1; } }
            else { if (dy1 !== 1) { nextDx1 = 0; nextDy1 = -1; } }
            break;
        case 's':
        case 'S':
            if (gameMode === 'pvp') { if (dy2 !== -1) { nextDx2 = 0; nextDy2 = 1; } }
            else { if (dy1 !== -1) { nextDx1 = 0; nextDy1 = 1; } }
            break;
        case 'a':
        case 'A':
            if (gameMode === 'pvp') { if (dx2 !== 1) { nextDx2 = -1; nextDy2 = 0; } }
            else { if (dx1 !== 1) { nextDx1 = -1; nextDy1 = 0; } }
            break;
        case 'd':
        case 'D':
            if (gameMode === 'pvp') { if (dx2 !== -1) { nextDx2 = 1; nextDy2 = 0; } }
            else { if (dx1 !== -1) { nextDx1 = 1; nextDy1 = 0; } }
            break;
    }
});

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;

        if (gameMode === 'pvp') {
            p2ScoreBox.style.display = 'block';
            highScoreBox.style.display = 'none';
            singleControls.style.display = 'none';
            pvpControls.style.display = 'flex';
        } else {
            p2ScoreBox.style.display = 'none';
            highScoreBox.style.display = 'block';
            singleControls.style.display = 'block';
            pvpControls.style.display = 'none';
        }
        init();
    });
});

resetBtn.addEventListener('click', init);

init();
