const words = ["computer", "javascript", "hangman", "developer", "canvas", "frontend", "variable"];
let selectedWord = words[Math.floor(Math.random() * words.length)];
let correctLetters = [];
let wrongLetters = [];

const wordDisplay = document.getElementById("word");
const wrongDisplay = document.getElementById("wrong-letters");
const keyboard = document.getElementById("keyboard");
const resetBtn = document.getElementById("reset");
const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");
const lettersCount = document.getElementById("lettersCount");

lettersCount.textContent = selectedWord.length;

function revealTwoLetters() {
    let revealed = [];
    while (revealed.length < 2) {
        let randomIndex = Math.floor(Math.random() * selectedWord.length);
        let letter = selectedWord[randomIndex];
        if (!revealed.includes(letter)) {
            revealed.push(letter);
            correctLetters.push(letter);
        }
    }
}

revealTwoLetters();

function drawHangman() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ff4fa3";
    ctx.beginPath();
    ctx.moveTo(10, 230);
    ctx.lineTo(200, 230);
    ctx.moveTo(50, 230);
    ctx.lineTo(50, 20);
    ctx.lineTo(140, 20);
    ctx.lineTo(140, 40);
    if (wrongLetters.length > 0) ctx.arc(140, 60, 15, 0, Math.PI * 2);
    if (wrongLetters.length > 1) { ctx.moveTo(140, 75); ctx.lineTo(140, 130); }
    if (wrongLetters.length > 2) { ctx.moveTo(140, 85); ctx.lineTo(120, 110); }
    if (wrongLetters.length > 3) { ctx.moveTo(140, 85); ctx.lineTo(160, 110); }
    if (wrongLetters.length > 4) { ctx.moveTo(140, 130); ctx.lineTo(120, 170); }
    if (wrongLetters.length > 5) { ctx.moveTo(140, 130); ctx.lineTo(160, 170); }
    ctx.stroke();
}

// Display word
function displayWord() {
    wordDisplay.innerHTML = selectedWord
        .split("")
        .map(letter => correctLetters.includes(letter) ? letter : "_")
        .join(" ");

    if (!wordDisplay.innerHTML.includes("_")) {
        setTimeout(() => {
            alert("🎉 You Win! 🎉");
            resetGame();
        }, 300);
    }
}

function updateWrongLetters() {
    wrongDisplay.textContent = `Wrong letters: ${wrongLetters.join(", ")}`;
    drawHangman();

    if (wrongLetters.length === 6) {
        setTimeout(() => {
            alert("💔 Game Over!");
            resetGame();
        }, 300);
    }
}

function createKeyboard() {
    keyboard.innerHTML = "";
    for (let i = 65; i <= 90; i++) {
        const button = document.createElement("button");
        button.textContent = String.fromCharCode(i);
        button.addEventListener("click", () => handleGuess(button));
        keyboard.appendChild(button);
    }
}

function handleGuess(button) {
    const letter = button.textContent.toLowerCase();
    button.disabled = true;

    if (selectedWord.includes(letter)) {
        correctLetters.push(letter);
        displayWord();
    } else {
        wrongLetters.push(letter);
        updateWrongLetters();
    }
}

function resetGame() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    correctLetters = [];
    wrongLetters = [];
    lettersCount.textContent = selectedWord.length;
    revealTwoLetters();
    createKeyboard();
    displayWord();
    wrongDisplay.textContent = "";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

createKeyboard();
displayWord();



