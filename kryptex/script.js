const rings = document.querySelectorAll(".ring");
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const correctPassword = ["P", "I", "N", "G", "O"];

rings.forEach((ring, index) => {
    let currentLetterIndex = 0;

    const letterDiv = ring.querySelector(".letter");
    const upBtn = ring.querySelector(".up");
    const downBtn = ring.querySelector(".down");

    const updateLetter = () => {
        letterDiv.textContent = alphabet[currentLetterIndex];
    };

    upBtn.addEventListener("click", () => {
        currentLetterIndex = (currentLetterIndex + 1) % alphabet.length;
        updateLetter();
    });

    downBtn.addEventListener("click", () => {
        currentLetterIndex = (currentLetterIndex - 1 + alphabet.length) % alphabet.length;
        updateLetter();
    });

    // Inicjalizacja
    updateLetter();
});

document.getElementById("checkBtn").addEventListener("click", () => {
    const entered = Array.from(rings).map(ring => ring.querySelector(".letter").textContent);
    const result = document.getElementById("result");

    if (entered.join("") === correctPassword.join("")) {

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

document.getElementById("closePopup1").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});