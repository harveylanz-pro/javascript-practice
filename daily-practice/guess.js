let secret = 7
let guess = 0

const readline = require('readline')
const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
}) 

function askQuestion() {
    input.question('Guess the number ', (randomNum) => {
        guess = parseInt(randomNum)    

        if (guess > secret) {
            console.log("Too High");
            askQuestion();
        } else if (guess < secret) {
             console.log("Too Low");
             askQuestion();
        } else {
            console.log("Correct");
            input.close();
        }        
    });
}

askQuestion();