
    const buttonColors = ["green", "red", "yellow", "blue"];
    let gamePattern = [];
    let userPattern = [];
    let level = 0;
    let started = false;
    let canClick = false;

    const startButton = document.getElementById("start-button");

    // Start game with button click
    startButton.addEventListener("click", startGame);

    // Also allow keyboard start for desktop
    document.addEventListener("keydown", (e) => {
      if (!started) {
        startGame();
      }
    });

    // Button click handler
    document.querySelectorAll(".button").forEach(button => {
      button.addEventListener("click", () => {
        if (!canClick) return;
        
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
        startButton.classList.add("hidden");
        nextSequence();
      }
    }

    function nextSequence() {
      userPattern = [];
      level++;
      canClick = false;
      updateLevelTitle(`Level ${level}`);
      
      const randomColor = buttonColors[Math.floor(Math.random() * 4)];
      gamePattern.push(randomColor);
      
      setTimeout(() => {
        flashButton(randomColor);
        playSound(randomColor);
        setTimeout(() => {
          canClick = true;
        }, 500);
      }, 500);
    }

    function checkAnswer(index) {
      if (gamePattern[index] === userPattern[index]) {
        if (userPattern.length === gamePattern.length) {
          canClick = false;
          setTimeout(nextSequence, 1000);
        }
      } else {
        gameOver();
      }
    }

    function gameOver() {
      playSound("wrong");
      updateLevelTitle(`Game Over! Score: ${level - 1}`);
      document.body.classList.add("game-over");
      setTimeout(() => document.body.classList.remove("game-over"), 200);
      canClick = false;
      resetGame();
      startButton.classList.remove("hidden");
      startButton.textContent = "Play Again";
    }

    function resetGame() {
      gamePattern = [];
      level = 0;
      started = false;
    }

    function flashButton(color) {
      const button = document.getElementById(color);
      button.classList.add("active");
      setTimeout(() => button.classList.remove("active"), 300);
    }

    function animatePress(color) {
      flashButton(color);
    }

    function playSound(color) {
      // Create simple beep sounds using Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Different frequencies for each color
      const frequencies = {
        green: 329.63,
        red: 261.63,
        yellow: 392.00,
        blue: 440.00,
        wrong: 110.00
      };
      
      oscillator.frequency.value = frequencies[color];
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    }

    function updateLevelTitle(text) {
      document.getElementById("level-title").textContent = text;
    }