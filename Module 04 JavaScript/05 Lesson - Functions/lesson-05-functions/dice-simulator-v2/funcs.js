function getNumber(message) {
    let validInput = false;
    let num, input;

    while (!validInput) {
        input = window.prompt(message);

        num = Number(input);

        if (!isNaN(num) && num > 0) {
            validInput = true;
        }
    }

    return num;
}

function initRolls() {
    const rolls = [];
    for (let i = 0; i < 11; i++) {
        rolls.push(0);
    }

    return rolls;
}

function rollDice(numRolls) {
    const rolls = initRolls();

    let die1, die2, roll;

    for (let i = 0; i < numRolls; i++) {
        // roll the dice
        die1 = Math.floor(Math.random() * 6) + 1;
        die2 = Math.floor(Math.random() * 6) + 1;

        roll = die1 + die2;
        // add one to the count at the right index for the roll (-2)
        rolls[roll - 2]++;
    }

    return rolls;
}

function logResults(numRolls, rolls) {
    console.log(`We rolled the dice ${numRolls} times...`);
    for (let i = 0; i < rolls.length; i++) {
        const num = i + 2;
        const count = rolls[i];
        const pct = Math.round(count / numRolls * 100);

        console.log(`${num} was rolled ${count} times (${pct}%)`);
    }
}
