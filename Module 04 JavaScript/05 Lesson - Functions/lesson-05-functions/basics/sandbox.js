function greeting() {
    console.log("hello!");
}

greeting(); // logs "hello!"

// name is a parameter
function sayHello(name) {
    console.log(`Hello, ${name}.`);
}

sayHello("Bob");   // "Bob" is the argument: logs "Hello, Bob."
sayHello("Ana");   // logs "Hello, Ana."

function sayFullName(firstName, lastName) {
    console.log(`Hello, ${firstName} ${lastName}.`);
}

sayFullName("Grace", "Hopper"); // logs "Hello, Grace Hopper."

function areaOfCircle(radius) {
    return Math.PI * Math.pow(radius, 2);
}

const area = areaOfCircle(5);
console.log(`The area is ${area.toFixed(1)}`); // The area is 78.5

function roll() {
    return Math.floor(Math.random() * 6) + 1;
}

function logRoll(die) {
    console.log(`You roll the die, it came up a ${die}.`);
}

logRoll(roll()); // roll() runs first, and its return value is passed to logRoll()

// a function can take an array and return one value
function getTotal(prices) {
    let total = 0;
    for (const price of prices) {
        total += price;
    }
    return total;
}

const cart = [4.99, 12.5, 3.25];
console.log(`Your total is $${getTotal(cart).toFixed(2)}`); // Your total is $20.74

// scope: where a variable lives
let clickCount = 0; // declared outside any function: it keeps its value between calls

function countClick() {
    clickCount++;
    const message = `Clicked ${clickCount} times`; // declared inside: created fresh on every call
    console.log(message);
}

countClick(); // Clicked 1 times
countClick(); // Clicked 2 times
// console.log(message); // ReferenceError: message is not defined
