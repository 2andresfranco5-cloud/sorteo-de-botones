const redButton = document.getElementById("btn-red");
const blueButton = document.getElementById("btn-blue");
const resetButton = document.getElementById("btn-reset");
const resultMessage = document.getElementById("result-message");

const choiceButtons = [redButton, blueButton];

function playRound() {
  const won = Math.random() < 0.5;

  resultMessage.textContent = won ? "Has ganado" : "Has perdido";
  resultMessage.className = `result-message ${won ? "win" : "lose"}`;
  resultMessage.hidden = false;

  choiceButtons.forEach((button) => {
    button.disabled = true;
  });

  resetButton.hidden = false;
  resetButton.focus();
}

function resetGame() {
  resultMessage.textContent = "";
  resultMessage.className = "result-message";
  resultMessage.hidden = true;

  resetButton.hidden = true;

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });

  redButton.focus();
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", playRound);
});

resetButton.addEventListener("click", resetGame);
