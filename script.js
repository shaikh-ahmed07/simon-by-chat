const buttonColors = ["green", "red", "yellow", "blue"];
let gamePattern = [];
let userPattern = [];
let level = 0;
let started = false;

// Start the game
document.addEventListener("keydown", startGame);

// Button click handler
document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("click", () => {
    const chosenColor = button.id;
    userPattern.push(chosenColor);
    playSound(chosenColor);
    animatePress(chosenColor);
    checkAnswer(userPattern.length - 1);
  });
});

function startGame() {
  if (!started) {
    started = true;
    nextSequence();
  }
}

function nextSequence() {
  userPattern = [];
  level++;
  updateLevelTitle(`Level ${level}`);
  const randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);
  flashButton(randomColor);
  playSound(randomColor);
}

function checkAnswer(index) {
  if (gamePattern[index] === userPattern[index]) {
    if (userPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    gameOver();
  }
}

function gameOver() {
  playSound("wrong");
  updateLevelTitle("Game Over, Press A Key to Restart");
  document.body.classList.add("game-over");
  setTimeout(() => document.body.classList.remove("game-over"), 200);
  resetGame();
}

function resetGame() {
  gamePattern = [];
  level = 0;
  started = false;
}

function flashButton(color) {
  const button = document.getElementById(color);
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 200);
}

function animatePress(color) {
  flashButton(color); // Reuse flashButton
}

function playSound(color) {
  const audio = new Audio(`sounds/${color}.mp3`);
  audio.play();
}

function updateLevelTitle(text) {
  document.getElementById("level-title").textContent = text;
}
