let noTexts = [
  "Sundari 🥹?",
  "Bujji 🥹?",
  "Idiot 🥹?"
];

let index = 0;

function noClick() {
  const noBtn = document.querySelector(".no-btn");

  // Change text
  noBtn.textContent = noTexts[index];
  index = (index + 1) % noTexts.length;

  // Move button
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function yesClick() {
  document.body.innerHTML = `
    <div class="yes-page">
      <div class="overlay">
        <h1>Happy Valentine’s Day ❤️</h1>
        <p>I love you Sundari 🥰</p>
      </div>

      <audio autoplay loop>
        <source src="love.mp3" type="audio/mpeg">
      </audio>

      <div class="hearts"></div>
      <canvas id="fireworks"></canvas>
    </div>
  `;

  createHearts();
  startFireworks();
}
function createHearts() {
  const heartsContainer = document.querySelector(".hearts");

  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }, 300);
}
function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createFirework() {
    const x = random(0, canvas.width);
    const y = random(0, canvas.height / 2);
    const particles = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: x,
        y: y,
        radius: 2,
        color: `hsl(${random(0,360)}, 100%, 50%)`,
        angle: random(0, 2 * Math.PI),
        speed: random(2, 6),
        alpha: 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.alpha -= 0.02;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
        ctx.fill();
      });

      if (particles[0].alpha > 0) {
        requestAnimationFrame(animate);
      }
    }

    animate();
  }

  setInterval(createFirework, 1000);
}


