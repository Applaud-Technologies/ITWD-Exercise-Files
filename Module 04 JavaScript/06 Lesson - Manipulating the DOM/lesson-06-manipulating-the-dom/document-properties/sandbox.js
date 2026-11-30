console.log(document.title);

console.log(document.URL);

console.log(document.body);

console.log(document.querySelectorAll("*"));

console.log(document.scripts.length);

for (let i = 0; i < document.scripts.length; i++) {
    console.log(document.scripts[i].src);
}
