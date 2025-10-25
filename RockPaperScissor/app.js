let userScore = 0;
let compScore = 0;
let msg = document.querySelector("#msg");

const userTotalScore = document.querySelector("#user-score");
const compTotalScore = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");

const resetBtn = document.querySelector("#reset-btn");


const drawGame = () => {
    msg.innerText = "Game Draw."
    msg.style.backgroundColor = "#9B8816"

}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#1E555C"
        userScore++;
    } else {
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#F15152"
        compScore++;
        
    }
}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const playGame = (userChoice) => { 
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();
    console.log("comp choice = ", compChoice);

    if(userChoice === compChoice){
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper"){
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice,compChoice);
        compTotalScore.innerText = compScore;
        userTotalScore.innerText = userScore;
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


resetBtn.addEventListener("click", () => {
    compScore = 0;
    userScore = 0;
    compTotalScore.innerText = compScore;
    userTotalScore.innerText = userScore;
    msg.innerText = "Play Your Move";
    msg.style.backgroundColor = "#3A2E39"
});