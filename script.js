function openAI() {
  document.getElementById("popup").classList.remove("hidden");
}

function closeAI() {
  document.getElementById("popup").classList.add("hidden");
}

function answer(type) {
  const r = document.getElementById("result");

  if (type === "age") r.innerText = "I am 18 years old.";
  if (type === "study") r.innerText = "I study Computer Science.";
  if (type === "skills")
    r.innerText = "HTML, CSS, JavaScript, Responsive Design, GitHub.";
  if (type === "goal")
    r.innerText = "To become a professional frontend developer.";
}

window.addEventListener("scroll", () => {
  document.querySelectorAll(".fill").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.style.width = el.getAttribute("data") + "%";
    }
  });
});

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let dots = [];

for (let i = 0; i < 80; i++) {
  dots.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1,
    vy: (Math.random() - 0.5) * 1,
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dots.forEach((d) => {
    d.x += d.vx;
    d.y += d.vy;

    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(draw);
}

draw();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
