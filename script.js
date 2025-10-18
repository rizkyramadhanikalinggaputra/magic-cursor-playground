const canvas = document.getElementById("magicCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let effectActive = false;

// Partikel
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 6 + 2;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    this.opacity = 1;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.opacity -= 0.02;
    if (this.opacity < 0) this.opacity = 0;
  }
  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// Event mouse (desktop)
window.addEventListener("mousemove", (e) => {
  if (!effectActive) return;
  for (let i = 0; i < 5; i++) {
    particles.push(new Particle(e.x, e.y));
  }
});

// Event sentuhan (mobile)
window.addEventListener("touchmove", (e) => {
  if (!effectActive) return;
  const touch = e.touches[0];
  for (let i = 0; i < 5; i++) {
    particles.push(new Particle(touch.clientX, touch.clientY));
  }
});

// Animasi
function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.opacity <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();

// Resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Tombol mulai
const startBtn = document.getElementById("start-btn");
const introScreen = document.getElementById("intro-screen");

startBtn.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  setTimeout(() => {
    introScreen.style.display = "none";
    effectActive = true;
  }, 1000);
});
