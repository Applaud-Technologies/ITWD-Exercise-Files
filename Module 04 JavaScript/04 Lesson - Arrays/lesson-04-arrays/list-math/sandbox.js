// split() breaks a string into an array of strings
const reading = "72,68,75,80,71";
const parts = reading.split(",");
console.log(parts);             // the pieces are still strings

// convert each piece and push it into a new array
const temps = [];
for (let i = 0; i < parts.length; i++) {
    temps.push(Number(parts[i]));
}
console.log(temps);

// join() goes the other way: array to string
console.log(`Readings: ${temps.join(", ")}`);

// sum: start at 0 and add every value
let total = 0;
for (const t of temps) {
    total += t;
}
console.log(`Total: ${total}`);

// average: the sum divided by how many values there are
const average = total / temps.length;
console.log(`Average: ${average.toFixed(1)}`);

// largest and smallest: start with the first value,
// then compare it with every other value
let highest = temps[0];
let lowest = temps[0];
for (let i = 1; i < temps.length; i++) {
    if (temps[i] > highest) {
        highest = temps[i];
    }
    if (temps[i] < lowest) {
        lowest = temps[i];
    }
}
console.log(`Highest: ${highest}, lowest: ${lowest}`);

// an empty array has no average: 0 / 0 is NaN
const empty = [];
console.log(empty.length);            // 0
console.log(0 / empty.length);        // NaN
