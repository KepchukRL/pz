const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let food = { x: 5, y: 5 };
let direction = { x: 0, y: 0 };
let score = 0;

function drawLightningEffect(x, y) {
    // Рисуем текст с эффектом молнии
    ctx.font = `${gridSize}px Arial`;
    ctx.fillStyle = '#ff0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Случайная обводка и тень для эффекта молнии
    const flashIntensity = Math.random() * 10 + 5; // Интенсивность вспышки
    const flashColor = `rgba(255, 255, ${Math.floor(Math.random() * 256)}, 0.8)`; // Случайный цвет обводки
    ctx.strokeStyle = flashColor;
    ctx.lineWidth = flashIntensity / 2;
    ctx.shadowBlur = flashIntensity; // Размытие тени
    ctx.shadowColor = flashColor; // Цвет тени

    // Применяем обводку и заливку
    ctx.strokeText('⚡', x, y);
    ctx.fillText('⚡', x, y);
}

function draw() {
    // Очистка экрана
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Рисуем змейку
    ctx.fillStyle = '#0f0';
    snake.forEach(segment => ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize));

    // Рисуем еду (эмоджи молнии) с анимацией обводки
    const foodX = food.x * gridSize + gridSize / 2;
    const foodY = food.y * gridSize + gridSize / 2;
    drawLightningEffect(foodX, foodY);

    // Обновляем счет
    document.querySelector('.score').textContent = `Счет: ${score}`;
}

function update() {
    // Новое положение головы змейки
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

    // Проверка на столкновение с границами
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        resetGame();
        return;
    }

    // Проверка на столкновение с самой собой
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        resetGame();
        return;
    }

    // Добавляем новую голову
    snake.unshift(head);

    // Проверка на съедание еды
    if (head.x === food.x && head.y === food.y) {
        score++;
        placeFood();
    } else {
        // Убираем хвост, если не съели еду
        snake.pop();
    }
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    // Проверка, чтобы еда не появилась на змейке
    if (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        placeFood();
    }
}

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    direction = { x: 0, y: 0 };
    score = 0;
    placeFood();
}

function handleKeyPress(event) {
    const key = event.key;
    if (key === 'ArrowUp' && direction.y === 0) {
        direction = { x: 0, y: -1 };
    } else if (key === 'ArrowDown' && direction.y === 0) {
        direction = { x: 0, y: 1 };
    } else if (key === 'ArrowLeft' && direction.x === 0) {
        direction = { x: -1, y: 0 };
    } else if (key === 'ArrowRight' && direction.x === 0) {
        direction = { x: 1, y: 0 };
    }
}

function gameLoop() {
    update();
    draw();
    setTimeout(gameLoop, 120); // Скорость увеличена (интервал 50 мс)
}

placeFood();
document.addEventListener('keydown', handleKeyPress);
gameLoop();