// MUSIC
let music = document.getElementById("mainMusic");

// RANDOM ROTATION
document.querySelectorAll(".photo").forEach(photo => {
    let rotation = Math.floor(Math.random() * 30 - 15);
    photo.style.setProperty('--r', rotation + "deg");
});

// INTRO
let enterBtn = document.getElementById("enterBtn");
let intro = document.getElementById("intro");
let mainSite = document.getElementById("mainSite");

enterBtn.addEventListener("click", () => {
    music.play();
    intro.style.opacity = 0;
    setTimeout(() => {
        intro.style.display = "none";
        mainSite.classList.remove("hidden");
    }, 1000);
});

// YES / NO buttons
let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let yesSize = 1;
let noSize = 1;

noBtn.addEventListener("click", function() {
    yesSize += 0.2;
    noSize -= 0.1;
    yesBtn.style.transform = `scale(${yesSize})`;
    noBtn.style.transform = `scale(${noSize})`;
    if (noSize <= 0.3) noBtn.style.display = "none";
});

yesBtn.addEventListener("click", function() {
    launchConfetti();
    setTimeout(() => {
        window.location.href = "celebration.html";
    }, 2000);
});

// CONFETTI
function launchConfetti() {
    for (let i=0; i<150; i++){
        let confetti = document.createElement("div");
        confetti.classList.add("confetti");
        document.body.appendChild(confetti);
        confetti.style.left = Math.random()*100 + "vw";
        confetti.style.backgroundColor = ["#ff4d6d","#ff85a2","#ffc2d1","#ffe5ec"][Math.floor(Math.random()*4)];
        confetti.style.animationDuration = 2 + Math.random()*3 + "s";
        setTimeout(()=> confetti.remove(), 5000);
    }
}
