
/* =================================
   1. MATRIX BACKGROUND ANIMATION
================================= */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;

let columns = Math.floor(canvas.width / fontSize);

let drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
}

function drawMatrix() {

    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px Consolas";

    for (let i = 0; i < drops.length; i++) {

        const character = letters[
            Math.floor(Math.random() * letters.length)
        ];

        ctx.fillText(
            character,
            i * fontSize,
            drops[i] * fontSize
        );

        if (
            drops[i] * fontSize > canvas.height &&
            Math.random() > 0.975
        ) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 40);


/* =================================
   2. GET HTML ELEMENTS
================================= */

const welcomeScreen = document.getElementById("welcomeScreen");

const terminalScreen = document.getElementById("terminalScreen");

const profileScreen = document.getElementById("profileScreen");

const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");

const unlockButton = document.getElementById("unlockButton");

const birthdayButton = document.getElementById("birthdayButton");

const terminalOutput = document.getElementById("terminalOutput");

const progressBar = document.getElementById("progressBar");

const loadingText = document.getElementById("loadingText");


/* =================================
   3. TERMINAL COMMANDS
================================= */

const commands = [

    "Initializing secure connection...",

    "Connecting to birthday server...",

    "Scanning engineer profile...",

    "Searching secret birthday files...",

    "Identity verification successful...",

    "Access permission granted...",

    "Loading special birthday surprise..."

];


/* =================================
   4. START MISSION BUTTON
================================= */

startButton.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");

    terminalScreen.classList.remove("hidden");

    runTerminal();

});


/* =================================
   5. TERMINAL LOADING FUNCTION
================================= */

function runTerminal() {

    let commandIndex = 0;

    let progress = 0;

    const terminalInterval = setInterval(function () {

        if (commandIndex < commands.length) {

            const line = document.createElement("p");

            line.textContent = "> " + commands[commandIndex];

            terminalOutput.appendChild(line);

            commandIndex++;

        }

        progress += 100 / commands.length;

        if (progress > 100) {
            progress = 100;
        }

        progressBar.style.width = progress + "%";

        loadingText.textContent =
            Math.round(progress) + "% Complete";

        if (commandIndex >= commands.length) {

            clearInterval(terminalInterval);

            setTimeout(function () {

                terminalScreen.classList.add("hidden");

                profileScreen.classList.remove("hidden");

            }, 1200);

        }

    }, 1000);

}


/* =================================
   6. UNLOCK SURPRISE BUTTON
================================= */

unlockButton.addEventListener("click", function () {

    profileScreen.classList.add("hidden");

    finalScreen.classList.remove("hidden");

});


/* =================================
   7. FINAL BIRTHDAY BUTTON
================================= */

birthdayButton.addEventListener("click", function () {

    finalScreen.classList.add("hidden");

    document.getElementById("surpriseScreen")
        .classList.remove("hidden");

});


/* =================================
   8. RESPONSIVE MATRIX CANVAS
================================= */

window.addEventListener("resize", function () {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);

    drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }

});

/* =================================
   FIREWORKS CELEBRATION
================================= */
/* =================================
   SOUNDCLOUD MUSIC PLAYER
================================= */

const soundcloudFrame = document.getElementById("soundcloudPlayer");

let soundcloudWidget = null;
let soundcloudReady = false;

if (soundcloudFrame && window.SC) {

    soundcloudWidget = SC.Widget(soundcloudFrame);

    soundcloudWidget.bind(SC.Widget.Events.READY, function () {

        soundcloudReady = true;

    });

}

const celebrateButton = document.getElementById("celebrateButton");
const fireworksCanvas = document.getElementById("fireworks");
const fireCtx = fireworksCanvas.getContext("2d");



let particles = [];
let fireworksStarted = false;

function resizeFireworks() {

    fireworksCanvas.width = fireworksCanvas.clientWidth;
    fireworksCanvas.height = fireworksCanvas.clientHeight;

}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);


function createFirework(x, y) {

    const colors = [
        "#ff0000",
        "#ffff00",
        "#00ff00",
        "#00ffff",
        "#ff00ff",
        "#ffffff"
    ];

    for (let i = 0; i < 60; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 100,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}


function animateFireworks() {

    fireCtx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.04;

        particle.life--;

        fireCtx.fillStyle = particle.color;

        fireCtx.beginPath();

        fireCtx.arc(
            particle.x,
            particle.y,
            3,
            0,
            Math.PI * 2
        );

        fireCtx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();



celebrateButton.addEventListener("click", function () {

    // First click par music start hoga
    if (!fireworksStarted) {

        fireworksStarted = true;

        // SoundCloud music play
        if (soundcloudWidget && soundcloudReady) {
            soundcloudWidget.play();
        }

    }

    // Fireworks launch
    resizeFireworks();

    for (let i = 0; i < 5; i++) {

        setTimeout(function () {

            const x = Math.random() * fireworksCanvas.width;

            const y = Math.random() * fireworksCanvas.height * 0.6;

            createFirework(x, y);

        }, i * 500);

    }

});




/* =================================
   CONFETTI CELEBRATION
================================= */

const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");

let confettiPieces = [];
let confettiAnimationStarted = false;

function resizeConfetti() {

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

}

resizeConfetti();

window.addEventListener("resize", resizeConfetti);


function createConfetti() {

    const colors = [
        "#ff0000",
        "#ffff00",
        "#00ff00",
        "#00ffff",
        "#ff00ff",
        "#ffffff"
    ];

    for (let i = 0; i < 150; i++) {

        confettiPieces.push({

            x: Math.random() * confettiCanvas.width,

            y: -Math.random() * confettiCanvas.height,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 4 + 2,

            rotation: Math.random() * 360,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}


function animateConfetti() {

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confettiPieces.forEach((piece) => {

        piece.y += piece.speed;

        piece.rotation += 3;

        confettiCtx.save();

        confettiCtx.translate(piece.x, piece.y);

        confettiCtx.rotate(piece.rotation * Math.PI / 180);

        confettiCtx.fillStyle = piece.color;

        confettiCtx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );

        confettiCtx.restore();

    });

    confettiPieces = confettiPieces.filter(
        piece => piece.y < confettiCanvas.height + 20
    );

    if (confettiPieces.length > 0) {

        requestAnimationFrame(animateConfetti);

    } else {

        confettiAnimationStarted = false;

    }

}


// Fireworks button ke saath confetti start
celebrateButton.addEventListener("click", function () {

    if (!confettiAnimationStarted) {

        confettiAnimationStarted = true;

        createConfetti();

        animateConfetti();

    }

});
