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

function addCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
}

function showResults(numRolls, rolls, table) {
    const head = table.getElementsByTagName("thead")[0];
    const body = table.getElementsByTagName("tbody")[0];

    // add a caption the first time, then reuse it
    let caption = table.querySelector("caption");
    if (caption === null) {
        caption = document.createElement("caption");
        caption.style.captionSide = "top";
        table.insertBefore(caption, head);
    }
    caption.textContent = `We rolled the dice ${numRolls} times...`;

    body.textContent = ""; // clear the rows from any earlier roll

    for (let i = 0; i < rolls.length; i++) {
        const num = i + 2;
        const count = rolls[i];
        const pct = Math.round(count / numRolls * 100);

        const row = document.createElement("tr");
        addCell(row, num);
        addCell(row, count);
        addCell(row, `${pct}%`);
        body.appendChild(row);
    }
}
