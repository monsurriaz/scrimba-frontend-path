let timerEl = document.getElementById("timer");
let startTime = 0;
let timerInterval;
let homeScoreEl = document.getElementById("home-score");
let guestScoreEl = document.getElementById("guest-score");
let homeScore = 0;
let guestScore = 0;

let homeFoulsEl = document.querySelector(".home-fouls span");
let guestFoulsEl = document.querySelector(".guest-fouls span");
let homeTimeoutEl = document.querySelector(".home-timeout span");
let guestTimeoutEl = document.querySelector(".guest-timeout span");

let preButtons = document.querySelectorAll(".pre-buttons button");

let homeTimeoutBtn = document.getElementById("home-timeout-btn");
let guestTimeoutBtn = document.getElementById("guest-timeout-btn");
let newGameBtn = document.getElementById("new-game-btn");

function updateTimer() {
  const minutes = Math.floor(startTime / 60);
  const seconds = startTime % 60;
  timerEl.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

function startTimer() {
  if (!timerInterval) {
    timerInterval = setInterval(() => {
      startTime++;
      updateTimer();
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  stopTimer();
  startTime = 0;
  updateTimer();
  startTimer();
}

function resetLead() {
  let lead = document.querySelector('.grid-column .lead')
  lead?.classList.remove('lead')
}

function newGame() {
  resetTimer();
  homeScoreEl.textContent = "0";
  guestScoreEl.textContent = "0";
  homeScore = 0;
  guestScore = 0;
  homeFoulsEl.textContent = "0";
  guestFoulsEl.textContent = "0";
  homeTimeoutEl.textContent = "0";
  guestTimeoutEl.textContent = "0";
  resetLead();
}

preButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const team = button.getAttribute("data-team");
    const value = parseInt(button.getAttribute("data-value"));

    if (team === "home-score") {
      homeScore += value;
      homeScoreEl.textContent = parseInt(homeScoreEl.textContent) + value;
    } else if (team === "guest-score") {
      guestScore += value;
      guestScoreEl.textContent = parseInt(guestScoreEl.textContent) + value;
    }

    resetLead();
    
    if (homeScore > guestScore) 
      homeScoreEl.classList.add('lead')
    else if(homeScore < guestScore)
      guestScoreEl.classList.add('lead')

  });
});

homeTimeoutBtn.addEventListener("click", () => {
  homeTimeoutEl.textContent = parseInt(homeTimeoutEl.textContent) + 1;
});

guestTimeoutBtn.addEventListener("click", () => {
  guestTimeoutEl.textContent = parseInt(guestTimeoutEl.textContent) + 1;
});

document.addEventListener("DOMContentLoaded", () => {
  startTimer();
});
