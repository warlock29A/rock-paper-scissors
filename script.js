function getComputerChoice(){
    let control = Math.floor(Math.random() * 3)
    if(control === 0){
        return "rock"
    }
    else if(control === 1 ){
        return "paper"
    }
    else{
        return "scissors"
    }
}

function getHumanChoice(){
    return prompt("Choose: Scissors/Paper/Rock")
}

let humanScore = 0
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    let human = humanChoice.toLowerCase()
    let computer = computerChoice.toLowerCase()

    if(human === "rock"){
        if( computer === "paper" ){
            computerScore++
            console.log("Paper beats rock. You lose!")
        }
        else if(computer === "scissors"){
            humanScore++
            console.log("Rock beats scissors. You win!")
        }
        else{
            console.log("It's a tie.")
        }
    }else if(human === "paper"){
        if(computer === "scissors"){
            computerScore++
            console.log("Scissors beats paper. You lose!")
        }
        else if(computer === "rock"){
            humanScore++
            console.log("Paper beats rock. You win!")
        }
        else{
            console.log("It's a tie.")
        }
    }else{ //Human === Scissors
        if(computer === "rock"){
            computerScore++
            console.log("Rock beats scissors. You lose!")
        }
        else if(computer === "paper"){
            humanScore++
            console.log("Scissors beats paper. You win!")
        }
        else{
            console.log("It's a tie.")
        }
    }
}


function playGame(){
    let round = 0
    while(round < 5){
        console.log("Round: " + (round + 1))
        round++
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()
        playRound(humanSelection, computerSelection)
    }
    console.log("Final Score: Human " + humanScore + " Computer " + computerScore)
    if(humanScore > computerScore){
        console.log("Human Wins!")
    }
    else{
        console.log("Computer Wins!")
    }
}

playGame()
