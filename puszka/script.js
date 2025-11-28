const correctCode1 = "482"; // Twój poprawny kod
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

document.getElementById("closePopup1").addEventListener("click", () => {
    /* document.getElementById("popup").classList.add("hidden"); */
    window.location.href = "../gra.html";
});

window.addEventListener("resize", () => {
    const isPortrait = window.innerHeight > window.innerWidth;
    console.log("Nowa orientacja:", isPortrait ? "pionowa" : "pozioma");
});




// Zamknięcie popupu
closePopup.addEventListener('click', () => {
    popup.classList.add('hidden');
});


function scaleContent() {

    const centerWrapper = document.querySelector('.wachlarz');

    // Wymiary bazowe projektu (np. projekt w Figma 1000x450)
    const baseWidth = 1000;
    const baseHeight = 450;

    // Faktyczna szerokość i wysokość widocznego obszaru
    const viewportWidth = window.visualViewport?.width || window.innerWidth;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;

    // Oblicz skalę (z zachowaniem proporcji)
    const scaleX = viewportWidth / baseWidth;
    const scaleY = viewportHeight / baseHeight;
    const scale = Math.min(scaleX, scaleY);

    // Oblicz przesunięcie, żeby element był zawsze w środku (bez ucinania)
    const offsetX = (viewportWidth - baseWidth * scale) / 2;
    const offsetY = (viewportHeight - baseHeight * scale) / 2;

    // Ustaw pozycję i skalę
    //centerWrapper.style.position = 'absolute';
    centerWrapper.style.transformOrigin = 'top left';
    centerWrapper.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
}

window.addEventListener('resize', scaleContent);
window.addEventListener('load', scaleContent);