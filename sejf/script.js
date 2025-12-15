const display = document.getElementById("display");
const buttons = document.querySelectorAll("#buttons button[data-num]");
const okButton = document.getElementById("ok");
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');

let inputCode = "";
const correctCode = "507";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (inputCode.length < 3) {
            inputCode += btn.dataset.num;
            display.textContent = inputCode;
        }
    });
});

okButton.addEventListener("click", () => {
    if (inputCode === correctCode) {
        display.textContent = "OTWARTE!";
        document.getElementById("popup").classList.remove("hidden");

    } else {
        display.textContent = "BŁĘDNY";

    }

    // czyści po 1,5s
    setTimeout(() => {
        display.textContent = "";

        inputCode = "";
    }, 1000);
});



document.getElementById("closePopup").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});

document.getElementById("closePopup1").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});

window.addEventListener("resize", () => {
    const isPortrait = window.innerHeight > window.innerWidth;
    console.log("Nowa orientacja:", isPortrait ? "pionowa" : "pozioma");
});

