let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    const choices = ["Rock", "Paper", "Scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a Draw!";
    } 
    else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win!";
        playerScore++;
    } 
    else {
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("result").textContent = result;
    document.getElementById("computer").textContent =
        "Computer chose: " + computerChoice;

    document.getElementById("score").textContent =
        "Player: " + playerScore + " | Computer: " + computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("result").textContent = "Make your choice!";
    document.getElementById("computer").textContent = "Computer: -";
    document.getElementById("score").textContent = "Player: 0 | Computer: 0";
}
