const form = document.getElementById("roll-form");
const rollsInput = document.getElementById("num-rolls");
const errorMessage = document.getElementById("error");
const table = document.getElementById("results");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the browser reloading the page

    const text = rollsInput.value.trim();
    const num = Number(text);

    if (text === "" || isNaN(num) || num <= 0) {
        errorMessage.textContent = "Please enter a number greater than 0.";
        table.classList.add("d-none");
        return;
    }

    errorMessage.textContent = "";
    const results = rollDice(num);
    showResults(num, results, table);
    table.classList.remove("d-none");
});
