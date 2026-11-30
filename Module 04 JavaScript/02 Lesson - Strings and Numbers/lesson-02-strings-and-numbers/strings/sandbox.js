const s = "Hello, world!";

// escaping quotes inside a string
let val = "The cow said, \"moo\".";
console.log(val);

val = s.length;
console.log(`"${s}" has ${val} characters`);

val = s.charAt(0);
console.log(`The first character is ${val}`);

// the last character of a string is always at index length - 1
val = s.charAt(s.length - 1);
console.log(`The last character is ${val}`);

val = s.indexOf("o");
console.log(`The first "o" is at index ${val}`);

val = s.indexOf("o", 5);
console.log(`Searching from index 5, the next "o" is at index ${val}`);

val = s.indexOf("z");
console.log(`There is no "z", so indexOf() returns ${val}`);

val = s.indexOf("world");
console.log(`"world" starts at index ${val}`);

val = s.slice(1, 4);
console.log(`slice(1, 4) gives ${val}`);

val = s.slice(7);
console.log(`slice(7) gives ${val}`);

val = s.slice(-4);
console.log(`slice(-4) gives ${val}`);

val = s.substring(1, 4);
console.log(`substring(1, 4) gives ${val}`);

val = s.toUpperCase();
console.log(`In upper case: ${val}`);

val = s.toLowerCase();
console.log(`In lower case: ${val}`);

const typed = "   Ada Lovelace   ";
val = typed.trim();
console.log(`trim() turns "${typed}" into "${val}"`);

val = s.replace("l", "L");
console.log(`replace("l", "L") gives ${val}`);

val = s.replaceAll("l", "L");
console.log(`replaceAll("l", "L") gives ${val}`);

const course = "intro to web development";
val = course.replaceAll(" ", "-");
console.log(`With dashes instead of spaces: ${val}`);
