let score = 0;

function rollDice() {

    let diceNumber = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").textContent = diceNumber;

    score = score + diceNumber;

    document.getElementById("score").textContent = score;

    if(diceNumber === 6){
        document.getElementById("result").textContent =
        "🎉 Awesome! You got 6";
    }
    else{
        document.getElementById("result").textContent =
        "You got " + diceNumber;
    }
}

document.getElementById("rollBtn")
.addEventListener("click", rollDice);