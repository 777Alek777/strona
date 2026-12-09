// ===== ZEGAR I DATA =====
const dateOptions = { day: "2-digit", month: "2-digit", year: "numeric" };

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("pl-PL", { hour12: false });
  const date = now.toLocaleDateString("pl-PL", dateOptions);

  document.getElementById("boot-date").textContent = date;
  document.getElementById("boot-time").textContent = time;
  document.getElementById("site-clock").textContent = time;
  document.getElementById("sidebar-date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);

// ===== PRZEJŚCIE Z EKRANU STARTOWEGO =====
const bootScreen = document.getElementById("boot-screen");
const site = document.getElementById("site");
let hasEntered = false;

function enterArchive() {
  if (hasEntered) return;
  hasEntered = true;
  bootScreen.classList.add("leaving");
  window.setTimeout(() => {
    bootScreen.classList.add("hidden");
    site.classList.remove("hidden");
  }, 450);
}

// Automatyczne wejście po 6 sekundach albo po kliknięciu / klawiszu.
const bootTimer = window.setTimeout(enterArchive, 6000);
window.addEventListener("keydown", () => {
  window.clearTimeout(bootTimer);
  enterArchive();
}, { once: true });
bootScreen.addEventListener("click", () => {
  window.clearTimeout(bootTimer);
  enterArchive();
}, { once: true });

// ===== TŁO MATRIX =====
const canvas = document.getElementById("matrix-bg");
const ctx = canvas.getContext("2d");
const characters = "アイウエオカキクケコサシスセソタチツテト012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 15;
let drops = [];
let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  canvas.width = Math.floor(canvasWidth * ratio);
  canvas.height = Math.floor(canvasHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const columns = Math.ceil(canvasWidth / fontSize);
  drops = Array.from({ length: columns }, () => Math.random() * -80);
}

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.075)";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const char = characters[Math.floor(Math.random() * characters.length)];
    const x = i * fontSize;
    const y = drops[i] * fontSize;
    ctx.fillStyle = Math.random() > 0.97 ? "#c4ff72" : "#20d94b";
    ctx.fillText(char, x, y);

    if (y > canvasHeight && Math.random() > 0.975) {
      drops[i] = Math.random() * -30;
    } else {
      drops[i] += 0.45;
    }
  }
  window.requestAnimationFrame(drawMatrix);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawMatrix();
