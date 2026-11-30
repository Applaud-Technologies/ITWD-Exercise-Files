// Pretend this is what a user typed into a box.
// Try changing it to "", "   ", "banana", "-4" and "19.5".
const text = "  19.5 ";

const trimmed = text.trim();
const value = Number(trimmed);

if (trimmed === "") {
    console.log("Please enter a number.");
}
else if (isNaN(value)) {
    console.log(`"${trimmed}" is not a number.`);
}
else if (value <= 0) {
    console.log("Please enter a number greater than 0.");
}
else {
    console.log(`Thanks! You entered ${value}.`);
}
