// The array lives outside the functions so it keeps its values between clicks
const guests = [];

const nameInput = document.getElementById("guest-name");
const addButton = document.getElementById("add-button");
const errorMessage = document.getElementById("error");
const guestList = document.getElementById("guest-list");
const guestCount = document.getElementById("guest-count");

function showGuests() {
    guestList.textContent = ""; // remove the old list items

    for (const guest of guests) {
        const item = document.createElement("li");
        item.classList.add("list-group-item");
        item.textContent = guest;
        guestList.appendChild(item);
    }

    guestCount.textContent = guests.length;
}

function addGuest() {
    const name = nameInput.value.trim();

    if (name === "") {
        errorMessage.textContent = "Please type a name first.";
        return;
    }

    if (guests.indexOf(name) !== -1) {
        errorMessage.textContent = `${name} is already on the list.`;
        return;
    }

    errorMessage.textContent = "";
    guests.push(name);
    showGuests();

    nameInput.value = "";
    nameInput.focus();
}

addButton.addEventListener("click", addGuest);
