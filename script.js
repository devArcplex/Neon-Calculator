const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const scientificButtons = document.querySelectorAll(".scientific-buttons button");
const scientificToggle = document.getElementById("scientificToggle");
const historySidebar = document.getElementById("historySidebar");
const historyToggle = document.getElementById("historyToggle");
const closeHistory = document.getElementById("closeHistory");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");
const overlay = document.getElementById("overlay");
const neonToggle = document.getElementById("neonToggle");
const calculator = document.querySelector(".calculator");

let currentInput = "";
let firstValue = "";
let operator = "";

/* Load History */
window.addEventListener("DOMContentLoaded", () => {
    const saved = JSON.parse(localStorage.getItem("calcHistory")) || [];
    saved.forEach(entry => addToHistory(entry, false));

    if (localStorage.getItem("neonMode") === "true") {
        calculator.classList.add("neon");
    }
});

/* Buttons */
buttons.forEach(btn => {
    btn.addEventListener("click", () => handleInput(btn.dataset.value));
});

function handleInput(value) {
    if (!value) return;

    if (!isNaN(value) || value === ".") {
        if (value === "." && currentInput.includes(".")) return;
        currentInput += value;
        display.value = currentInput;
    }
    else if (value === "C") {
        currentInput = "";
        firstValue = "";
        operator = "";
        display.value = "";
    }
    else if (value === "=") {
        if (firstValue && operator && currentInput) {
            const result = eval(`${firstValue}${operator}${currentInput}`);
            const entry = `${firstValue} ${operator} ${currentInput} = ${result}`;
            addToHistory(entry);
            display.value = result;
            currentInput = result.toString();
            firstValue = "";
            operator = "";
        }
    }
    else {
        firstValue = currentInput;
        operator = value;
        currentInput = "";
    }
}

/* History */
function addToHistory(entry, save = true) {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
    if (save) {
        const items = Array.from(historyList.children).map(li => li.textContent);
        localStorage.setItem("calcHistory", JSON.stringify(items));
    }
}

clearHistoryBtn.addEventListener("click", () => {
    historyList.innerHTML = "";
    localStorage.removeItem("calcHistory");
});

/* Sidebar */
historyToggle.onclick = () => {
    historySidebar.classList.add("active");
    overlay.classList.add("active");
};

closeHistory.onclick = closeSidebar;
overlay.onclick = closeSidebar;

function closeSidebar() {
    historySidebar.classList.remove("active");
    overlay.classList.remove("active");
}

/* Scientific */
scientificToggle.onclick = () => {
    document.getElementById("scientificButtons").classList.toggle("active");
};

scientificButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const val = parseFloat(display.value);
        if (isNaN(val)) return;
        let result;
        switch(btn.dataset.func) {
            case "sqrt": result = Math.sqrt(val); break;
            case "square": result = val * val; break;
            case "sin": result = Math.sin(val); break;
            case "cos": result = Math.cos(val); break;
        }
        display.value = result;
        currentInput = result.toString();
    });
});

/* Neon */
neonToggle.onclick = () => {
    calculator.classList.toggle("neon");
    localStorage.setItem("neonMode", calculator.classList.contains("neon"));
};

/* Particles */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = "rgba(0,255,255,0.5)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 80; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

initParticles();
animate();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});