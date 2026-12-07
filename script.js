function getComputedChoice() {
    if (Math.random() <= 0.33) {
        return 'rock';
    } else if (Math.random() >= 0.66) {
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice() {
    let humanChoice = prompt('Choose rock, paper or scissors: ');
    return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    switch (humanChoice) {
        case computerChoice:
            console.log('Draw');
            break;
        case 'rock':
            if (computerChoice == 'paper') {
                console.log('You lose! ' + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + ' beats ' + humanChoice + '.');
                computerScore++;

            } else {
                console.log('You win! ' + humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1) + ' beats ' + computerChoice + '.');
                humanScore++;
            }
            break;
        case 'paper':
            if (computerChoice == 'rock') {
                console.log('You win! ' + humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1) + ' beats ' + computerChoice + '.');
                humanScore++;

            } else {
                console.log('You lose! ' + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + ' beats ' + humanChoice + '.');
                computerScore++;

            }
            break;
        case 'scissors':
            if (computerChoice == 'paper') {
                console.log('You win! ' + humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1) + ' beats ' + computerChoice + '.');
                humanScore++;

            } else {
                console.log('You lose! ' + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + ' beats ' + humanChoice + '.');
                computerScore++;

            }
            break;
        default:
            break;
    }
}


function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputedChoice();

        playRound(humanSelection, computerSelection);

        console.log(humanScore, computerScore);
    }

    if (humanScore > computerScore) {
        console.log('You Win!')
    } else if(computerScore > humanScore) {
        console.log('You Lose!')
    } else {
        console.log('Draw');
    }

    console.log('Final Score:', humanScore, computerScore);
}

playGame();