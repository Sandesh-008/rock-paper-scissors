// Random background changer
const gradients = [
  "linear-gradient(135deg, #ff512f, #dd2476)",  // Sunset
  "linear-gradient(135deg, #00c6ff, #0072ff)",  // Ocean
  "linear-gradient(135deg, #fc466b, #3f5efb)",  // Neon pink-blue
  "linear-gradient(135deg, #11998e, #38ef7d)",  // Green vibes
  "linear-gradient(135deg, #f7971e, #ffd200)"   // Golden
];

document.body.style.background = gradients[Math.floor(Math.random() * gradients.length)];


let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Function to generate computer choice
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Game Draw, Play again.";
  msg.style.background = "linear-gradient(90deg,#6a11cb,#2575fc)";
};

// Show winner
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    userScorePara.style.transform = "scale(1.3)";
    setTimeout(() => (userScorePara.style.transform = "scale(1)"), 300);

    msg.innerText = `🔥 You Win! ${userChoice} beats ${compChoice}`;
    msg.style.background = "linear-gradient(90deg,#00b09b,#96c93d)";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    compScorePara.style.transform = "scale(1.3)";
    setTimeout(() => (compScorePara.style.transform = "scale(1)"), 300);

    msg.innerText = `💀 You Lose. ${compChoice} beats ${userChoice}`;
    msg.style.background = "linear-gradient(90deg,#ff512f,#dd2476)";
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true; // ✅ fixed
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

// Add event listeners
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});


