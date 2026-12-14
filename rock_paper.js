let userScore= 0;
let botScore = 0;

const choices = document.querySelectorAll (".choice");
const msg = document.querySelector ("#msg");

const userScorePara = document.querySelector("#user-score");
const botScorePara = document.querySelector("#bot-score");

const genBotChoice = ()=>{
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
 
};

const drawGame = ()=>{
    msg.innerText = "Game Was Draw,Try Again"
    msg.style.backgroundColor ="#092635"
}

const showWinner = (userWin,userChoice, botChoice) =>{
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `!! You Won!! Your ${userChoice} beats ${botChoice}`;
        msg.style.backgroundColor = "#0baf18"
    }else {
        botScore ++ ;
        botScorePara.innerText =botScore;
        msg.innerText = `!!You Lost!! ${botChoice} beats your ${userChoice} choice`;
        msg.style.backgroundColor = "rgb(204, 10, 10)";
    }
};

const playGame = (userChoice) => {
    const botChoice = genBotChoice();

    if(userChoice === botChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = botChoice === "paper" ? false:true ; 
    } else if(userChoice === "paper"){
         userWin = botChoice === "scissor" ? false : true ;
    }else{
        userWin = botChoice === "rock" ? false : true ;
    }
    showWinner(userWin,userChoice,botChoice);
    
}
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});