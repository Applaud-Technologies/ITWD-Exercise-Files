// Text from a prompt or a form input is always a string
const input = "42";
console.log(typeof input);           // string
console.log(input + 8);              // 428 (the + joins two strings)

const num = Number(input);
console.log(typeof num);             // number
console.log(num + 8);                // 50

console.log(Number("3.75"));         // 3.75
console.log(Number("  7  "));        // 7 (spaces at the ends are ignored)
console.log(Number("banana"));       // NaN
console.log(Number("12px"));         // NaN
console.log(Number(""));             // 0 (watch out for this one!)

console.log(parseInt("12px"));       // 12
console.log(parseInt("3.9"));        // 3
console.log(parseFloat("3.75 kg"));  // 3.75
console.log(parseInt("px12"));       // NaN
console.log(parseInt(""));           // NaN

console.log(String(42) + "!");       // 42!

// NaN is not equal to anything, not even itself
console.log(NaN === NaN);            // false

// so use isNaN() to test for it
console.log(isNaN(Number("banana")));  // true
console.log(isNaN(Number("17")));      // false
console.log(Number.isNaN(Number("banana")));  // true
