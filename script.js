/* PAGE NAVIGATION */
function showSection(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* ====================
   GAME 1: GUESS NUMBER
   ==================== */
function guessGame() {
    let n = Math.floor(Math.random() * 10) + 1;
    let g = prompt("Guess number 1–10");
    if (!g) return;
    document.getElementById("gameResult").innerText =
        (parseInt(g) === n) ? "🎉 Correct!" : "❌ Wrong! Number was " + n;
}

/* ====================
   GAME 2: CLICK SNAKE
   ==================== */
let canvas, ctx;
let snake, food, direction, gameLoop;
const box = 20;

function startSnake() {
    clearInterval(gameLoop);
    document.getElementById("snakeContainer").innerHTML = "";

    canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 400;
    canvas.style.border = "2px solid black";
    document.getElementById("snakeContainer").appendChild(canvas);

    ctx = canvas.getContext("2d");

    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";

    food = {
        x: Math.floor(Math.random() * 19) * box,
        y: Math.floor(Math.random() * 19) * box
    };

    gameLoop = setInterval(drawSnake, 200);
}

/* CHANGE DIRECTION BY CLICK */
function setDirection(dir) {
    if (
        (dir === "LEFT" && direction !== "RIGHT") ||
        (dir === "RIGHT" && direction !== "LEFT") ||
        (dir === "UP" && direction !== "DOWN") ||
        (dir === "DOWN" && direction !== "UP")
    ) {
        direction = dir;
    }
}

function drawSnake() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Draw snake
    snake.forEach((part, i) => {
        ctx.fillStyle = i === 0 ? "green" : "lightgreen";
        ctx.fillRect(part.x, part.y, box, box);
    });

    let head = { ...snake[0] };

    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;

    // Game over
    if (
        head.x < 0 || head.y < 0 ||
        head.x >= canvas.width || head.y >= canvas.height ||
        snake.some(p => p.x === head.x && p.y === head.y)
    ) {
        clearInterval(gameLoop);
        alert("🐍 Game Over");
        return;
    }

    // Eat food
    if (head.x === food.x && head.y === food.y) {
        food = {
            x: Math.floor(Math.random() * 19) * box,
            y: Math.floor(Math.random() * 19) * box
        };
    } else {
        snake.pop();
    }

    snake.unshift(head);
}
/* ====================
   LOGIN VALIDATION
   ==================== */
function loginUser() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let result = document.getElementById("loginResult");

    if (username === "" || password === "" || confirmPassword === "") {
        result.style.color = "red";
        result.innerText = "❌ All fields are required!";
        return;
    }

    if (password !== confirmPassword) {
        result.style.color = "red";
        result.innerText = "❌ Passwords do not match!";
        return;
    }

    result.style.color = "green";
    result.innerText = "✅ Login successful! Welcome, " + username;
}
