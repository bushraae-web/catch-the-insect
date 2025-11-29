const screens = document.querySelectorAll('.screen');
const startBtn = document.getElementById('start-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const chooseInsectBtns = document.querySelectorAll('.choose-insect-btn');
const gameContainer = document.getElementById('game-container');

const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restart-btn');

let seconds = 0;
let score = 0;
let selectedInsect = {};
let spawnSpeed = 1000;     // default = medium
let lastCatchTime = 0;
let streak = 0;

// Screen 1 → Screen 2
startBtn.addEventListener('click', () => screens[0].classList.add('up'));

// Difficulty selection → Screen 3
difficultyBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    spawnSpeed = Number(btn.dataset.speed);
    screens[1].classList.add('up');
  });
});

// Select insect → Screen 4
chooseInsectBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    selectedInsect = {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt'),
    };

    screens[2].classList.add('up');
    setTimeout(createInsect, 1000);
    startGame();
  });
});

// Start timer
function startGame() {
  setInterval(increaseTime, 1000);
}

function increaseTime() {
  let m = Math.floor(seconds / 60);
  let s = seconds % 60;

  m = m < 10 ? `0${m}` : m;
  s = s < 10 ? `0${s}` : s;

  timeEl.innerHTML = `Time: ${m}:${s}`;
  seconds++;
}

// Create insect
function createInsect() {
  const insect = document.createElement('div');
  insect.classList.add('insect');

  const { x, y } = getRandomLocation();
  insect.style.top = `${y}px`;
  insect.style.left = `${x}px`;

  insect.innerHTML = `
    <img src="${selectedInsect.src}" 
         alt="${selectedInsect.alt}"
         style="transform: rotate(${Math.random() * 360}deg)" />
  `;

  insect.addEventListener('click', catchInsect);

  gameContainer.appendChild(insect);
}

// Random location
function getRandomLocation() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  return {
    x: Math.random() * (width - 200) + 100,
    y: Math.random() * (height - 200) + 100,
  };
}

// Catch insect
function catchInsect() {
  increaseScore();

  this.classList.add('caught');
  setTimeout(() => this.remove(), 2000);

  // Spawn new insects based on difficulty
  setTimeout(createInsect, spawnSpeed);
  setTimeout(createInsect, spawnSpeed + 400);
}

// Score system with streak combo bonus
function increaseScore() {
  const now = Date.now();

  if (now - lastCatchTime < 2000) {
    streak++;
    if (streak >= 3) {
      score += 2; // bonus!
    }
  } else {
    streak = 1;
  }

  lastCatchTime = now;

  score++;

  if (score > 19) {
    message.classList.add('visible');
    restartBtn.style.display = "inline-block";
  }

  scoreEl.innerHTML = `Score: ${score}`;
}

// Missed click penalty
gameContainer.addEventListener('click', e => {
  if (!e.target.classList.contains('insect') &&
      !e.target.parentElement.classList.contains('insect')) {
    score = Math.max(0, score - 1);
    scoreEl.innerHTML = `Score: ${score}`;
  }
});

// Restart game
restartBtn.addEventListener('click', () => {
  window.location.reload();
});
