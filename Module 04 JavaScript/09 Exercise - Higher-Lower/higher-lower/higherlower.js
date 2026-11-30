// Higher Lower starter
// 1. Pick a random whole number from 1 to 20 and store it.
// 2. Create an empty array to remember the guesses.
// 3. Select the form, the input, the message paragraph and the guess list.
// 4. Listen for the form's "submit" event. In the handler:
//    - call event.preventDefault() so the page does not reload
//    - read the input's value and convert it to a number
//    - if it is empty or not a number, show "That is not a number!"
//    - if it is less than 1 or greater than 20, show "That number is not in range, try again."
//    - otherwise push it into the array, add it to the list as an li, and show
//      "You got it!", "No, try a higher number." or "No, try a lower number."
//    - clear the input so the player can type the next guess
