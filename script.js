
let container = document.getElementById("roulette");
let btn = document.getElementById("spin");
let currentDegree = 0;

const spinSound = new Audio("assets/spin.mp3");
const resultSound = new Audio("assets/result.mp3");

btn.onclick = function() {
    console.log("Tourner !")
    spinSound.currentTime = 0;
    spinSound.play().then();

    let randomDegree = Math.floor(Math.random() * 2500) + 2500;
    currentDegree += randomDegree;
    container.style.transform = `rotate(${currentDegree}deg)`;
    setTimeout(() => resultSound.play(), 3500);
    setTimeout(() => console.log("Résultat !"), 3750);
}
