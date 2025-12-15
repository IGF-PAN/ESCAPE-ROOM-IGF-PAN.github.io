const correctCode1 = "1995"; // Twój poprawny kod
const checkBtn = document.getElementById('checkBtn');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');

checkBtn.addEventListener('click', () => {
    // Pobierz cyfry z każdego kółka (wheel)
    const digits = Array.from(document.querySelectorAll('.wheel span'))
        .map(span => span.textContent)
        .join('');

    if (digits === correctCode1) {

        // Pokaż popup
        document.getElementById("popup").classList.remove("hidden");
    } else {
        result.textContent = "Błędne hasło. Spróbuj ponownie.";
        result.style.color = "red";
    }
});

document.getElementById("closePopup").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});

window.addEventListener("resize", () => {
    const isPortrait = window.innerHeight > window.innerWidth;
    console.log("Nowa orientacja:", isPortrait ? "pionowa" : "pozioma");
});


// sejf

// Upewnij się, że elementy istnieją
const dial = document.getElementById('safeDial');
const upArrow = document.getElementById('upArrow');
const downArrow = document.getElementById('downArrow');
const confirmDigit = document.getElementById('confirmDigit');
const digitDisplay = document.getElementById('digitDisplay');
const enteredCodeDisplay = document.getElementById('enteredCode');



let currentRotation = 0;
let currentDigit = 0;
let codeEntered = [];
const step = 36; // 360° / 10 cyfr
const correctCode = "8939"; // Twój kod sejfu

// Funkcja do aktualizacji wyświetlacza
function updateDisplay() {
    digitDisplay.textContent = ` ${currentDigit}`;
    enteredCodeDisplay.textContent =
        `Kod: ${codeEntered.join(" ") + " _".repeat(4 - codeEntered.length)}`;
}

// Obsługa strzałek
upArrow.addEventListener('click', () => {
    currentDigit = (currentDigit + 1) % 10;
    currentRotation -= step;
    dial.style.transform = `translate(-50%, -50%) rotate(${currentRotation}deg)`;
    updateDisplay();
});

downArrow.addEventListener('click', () => {
    currentDigit = (currentDigit - 1 + 10) % 10;
    currentRotation += step;
    dial.style.transform = `translate(-50%, -50%) rotate(${currentRotation}deg)`;
    updateDisplay();
});

// Zatwierdzanie cyfry
confirmDigit.addEventListener('click', () => {
    if (codeEntered.length < 4) {
        codeEntered.push(currentDigit);
        updateDisplay();

        if (codeEntered.length === 4) {
            const finalCode = codeEntered.join('');
            if (finalCode === correctCode) {
                enteredCodeDisplay.textContent = "✅ Kod poprawny!";
                dial.style.transition = "transform 1s ease-in-out";
                dial.style.transform = "translate(-50%, -50%) rotate(720deg)";
                setTimeout(() => {
                    window.location.href = "film.html"; // strona z filmem
                }, 1200);
            } else {
                enteredCodeDisplay.textContent = "❌ Zły kod! Spróbuj ponownie.";
                codeEntered = [];
                setTimeout(updateDisplay, 1500);
            }
        }
    }
});

// Zamknięcie popupu
closePopup.addEventListener('click', () => {
    popup.classList.add('hidden');
});

document.getElementById("closePopup1").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});

// Wywołanie początkowe
updateDisplay();

// end sejf