let guess;
let min = 1;
let max = 10;
let number;
let random = Math.floor(Math.random() * (max - min + 1)) + min;
let attempt = 0;
let running = true;

while (running) {

    number = window.prompt("Guess a number between 1 to 10");
    guess = Number(number);

    if (isNaN(guess)) {
        window.alert(`Please enter a valid number`);
        continue;
    }

    if (guess < min || guess > max) {
        window.alert(`Number out of range! Please guess a number between 1 to 10`);
        continue;
    }

    attempt++;  // Count every valid guess

    if (guess > random) {
        window.alert(`Too high! Try again.`);
    }
    else if (guess < random) {
        window.alert(`Too low! Try again.`);
    }
    else {
        window.alert(`Congratulations! You guessed the correct number in ${attempt} attempts.`);
        running = false;
    }
}
