let userScore =  0;
let compScore =  0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const getCompChoice = () =>{
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];

}
const drawGame = () => {
    msg.innerText = "Game was Draw.play again";
     msg.style.backgroundColor ="#081b31";
};
const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
    }else{
        compScore++;
        compScorepara.innerText = userScore;
        msg.innerText = `You lost. ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor ="Red"
    
    }
};


const playGame = (userChoice) => {

    const compChoice = getCompChoice();
    console.log("comp choice =",compChoice);

    if(userChoice === compChoice){
        //draw game
        drawGame();
    }else {
        let userWin = true;
        if(userChoice == "rock"){
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
       const userChoice= choice.getAttribute("id");
        playGame(userChoice);
 });

});
