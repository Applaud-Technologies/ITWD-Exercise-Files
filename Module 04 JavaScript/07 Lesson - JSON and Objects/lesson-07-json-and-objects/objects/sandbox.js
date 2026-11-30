const cat = new Object();
cat.name = "Fluffy";
cat.breed = "Bombay Cat";
cat.age = 3;
cat.meow = function () {
    console.log(`${this.name} says 'Meow!'.`);
};

console.log(cat);
cat.meow();

const cat2 = {
    name: "Fluffy",
    breed: "Bombay Cat",
    age: 3,
    meow: function () {
        console.log(`${this.name} says 'Meow!'.`);
    }
};

console.log(cat2);
cat2.meow(); // Fluffy says 'Meow!'.

const owner = {
    name: "Jane Doe",
    city: "Chicago"
};

cat.owner = owner;

console.log(cat);
console.log(`${cat.name} is owned by ${cat.owner.name}.`);

// bracket syntax
console.log(cat["breed"]); // Bombay Cat

console.log(typeof cat.unknown); // undefined

delete cat.age;
console.log(cat.age); // undefined

// comparing objects
const cup = {
    color: "blue",
    vol: 12
};

const cup2 = {
    color: "blue",
    vol: 12
};

console.log(cup === cup2); // false

const cup3 = cup2;

console.log(cup3 === cup2); // true

cup2.color = "red";
console.log(cup3.color); // red
console.log(cup.color);  // blue

let x = 2;
let y = x;
x = 4;
console.log(y); // still 2

// an array of objects
const books = [
    { title: "Charlotte's Web", author: "E. B. White", pages: 192 },
    { title: "The Hobbit", author: "J. R. R. Tolkien", pages: 310 },
    { title: "Matilda", author: "Roald Dahl", pages: 240 }
];

for (const book of books) {
    console.log(`${book.title} by ${book.author}`);
}

for (const book of books) {
    if (book.pages > 200) {
        console.log(`${book.title} has more than 200 pages.`);
    }
}

// JSON
const json = '{"name":"Fritz", "breed":"Tabby", "age":3, "colors":["white","grey","black"], "owner": {"name":"Jane Doe"}}';
const cat4 = JSON.parse(json);
console.log(cat4);
console.log(cat4.colors[1]); // grey

const catsJSON = '[{"name":"Fluffy", "breed":"Bombay Cat", "age":3}, {"name":"Fritz", "breed":"Tabby", "age":3}]';
const catList = JSON.parse(catsJSON);
console.log(catList);
console.log(catList.length); // 2

const catJSON = JSON.stringify(cat);
console.log(catJSON);
