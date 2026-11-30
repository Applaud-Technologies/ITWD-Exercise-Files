const main = document.querySelector(".container");

const newNode = document.createElement("p");
newNode.innerHTML = "DOM manipulation is <strong>super cool</strong>!";

main.appendChild(newNode);

const p2 = main.getElementsByTagName("p")[1];
main.removeChild(p2);

console.log(newNode.innerText);
console.log(newNode.innerHTML);
console.log(newNode.childNodes);
console.log(newNode.textContent);

// replaceChild(newChild, oldChild): the replacement comes FIRST
const oldHeading = main.querySelector("h1");
const newHeading = document.createElement("h1");
newHeading.textContent = "My JavaScript Sandbox";
main.replaceChild(newHeading, oldHeading);
