// Find the elements we need once, when the page loads.
const nameInput = document.getElementById('name');
const helloButton = document.getElementById('say-hello');
const greeting = document.getElementById('greeting');

// This function runs every time the button is clicked.
function sayHi() {
  const name = nameInput.value.trim();

  if (name === '') {
    greeting.textContent = 'Please type your name first.';
  } else {
    greeting.textContent = 'Hello, ' + name + '!';
  }
}

// Ask the button to call sayHi whenever it is clicked.
helloButton.addEventListener('click', sayHi);
