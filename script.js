
/* CHRISTMAS SNOW ANIMATION */

const snowContainer = document.createElement("div");
snowContainer.classList.add("snow-container");
document.body.appendChild(snowContainer);

function createSnowflake() {
    const snowflake = document.createElement("span");
    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 12 + 8 + "px";
    snowContainer.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 10000);
}

setInterval(createSnowflake, 250);


/* WELCOME TO GIFT SECTION + BACKGROUND MUSIC */

const openBtn = document.getElementById("openBtn");
const welcomeSection = document.querySelector(".welcome");
const giftSection = document.getElementById("giftSection");
const bgMusic = document.getElementById("bgMusic");

openBtn.addEventListener("click", function () {

    if (bgMusic) {
        bgMusic.volume = 0.5;

        bgMusic.play().catch(error => {
            console.log("Music playback was blocked:", error);
        });
    }

    welcomeSection.style.display = "none";
    giftSection.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* LETTER TYPING EFFECT */

const revealBtn = document.getElementById("revealBtn");
const letterSection = document.getElementById("letterSection");
const giftBox = document.getElementById("giftBox");
const letterMessage = document.querySelector(".letter-message");
const toEndingBtn = document.getElementById("toEndingBtn");

const originalLetterText = letterMessage.textContent.trim();

let typingTimer;

toEndingBtn.style.display = "none";


/* REVEAL CHRISTMAS LETTER */

revealBtn.addEventListener("click", function () {

    giftBox.style.transition = "1s ease";
    giftBox.style.transform = "scale(0.7)";
    giftBox.style.opacity = "0";

    revealBtn.style.display = "none";

    setTimeout(function () {

        giftBox.style.display = "none";
        letterSection.classList.add("show");
        letterMessage.textContent = "";

        window.scrollTo({
            top: letterSection.offsetTop - 80,
            behavior: "smooth"
        });

        let index = 0;

        typingTimer = setInterval(function () {

            letterMessage.textContent =
                originalLetterText.slice(0, index + 1);

            index++;

            if (index >= originalLetterText.length) {

                clearInterval(typingTimer);

                setTimeout(function () {
                    toEndingBtn.style.display = "block";
                }, 500);
            }

        }, 150);

    }, 1000);
});


/* ONE LAST THING TYPING EFFECT */

const endingSection = document.getElementById("endingSection");
const endingMessage = document.querySelector(".ending-message");

const originalEndingText = endingMessage.textContent.trim();

let endingTypingTimer;

toEndingBtn.addEventListener("click", function () {

    giftSection.style.display = "none";
    endingSection.style.display = "block";

    endingMessage.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    let index = 0;

    endingTypingTimer = setInterval(function () {

        endingMessage.textContent =
            originalEndingText.slice(0, index + 1);

        index++;

        if (index >= originalEndingText.length) {
            clearInterval(endingTypingTimer);
        }

    },150);
});


/* START OVER */

const readAgainBtn = document.getElementById("readAgainBtn");

readAgainBtn.addEventListener("click", function () {

    clearInterval(typingTimer);
    clearInterval(endingTypingTimer);

    endingSection.style.display = "none";
    welcomeSection.style.display = "block";
    giftSection.style.display = "none";

    giftBox.style.display = "block";
    giftBox.style.opacity = "1";
    giftBox.style.transform = "scale(1)";

    revealBtn.style.display = "inline-block";

    letterSection.classList.remove("show");
    letterMessage.textContent = originalLetterText;
    endingMessage.textContent = originalEndingText;

    toEndingBtn.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* GOLDEN SPARKLE ANIMATION */

function createSparkle() {
    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");
    sparkle.textContent = "✦";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.fontSize = Math.random() * 12 + 8 + "px";
    sparkle.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 6000);
}

setInterval(createSparkle, 700);
