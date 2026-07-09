const params = new URLSearchParams(window.location.search);
const nameFromUrl = params.get("name");

if (nameFromUrl) {
    document.getElementById("navBrotherName").innerText = nameFromUrl + " Bhaiyya";
}



// Typewriter Animation

const typingText = document.getElementById("typingText");
const text = "freelance salary.";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 90);
    }
}

typeWriter();


// Floating Hearts / Coins Animation

const floatingElements = document.getElementById("floatingElements");
const symbols = ["❤️", "✨", "🪙", "🤎"];

function createFloatingItem() {
    const item = document.createElement("div");
    item.classList.add("float-item");

    item.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = Math.random() * 100 + "vw";
    item.style.animationDuration = Math.random() * 6 + 6 + "s";
    item.style.fontSize = Math.random() * 10 + 14 + "px";

    floatingElements.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 12000);
}

setInterval(createFloatingItem, 700);


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Gift Card Reveal Animation

let giftOpened = false;

function revealGift() {
    const giftInner = document.getElementById("giftInner");

    if (!giftOpened) {
        giftInner.classList.add("open");
        launchConfetti();
        giftOpened = true;
    }
}


// Confetti Animation

function launchConfetti() {
    const confettiSymbols = ["❤️", "✨", "🪙", "🎉", "🤎"];

    for (let i = 0; i < 45; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        confetti.innerText = confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)];
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = Math.random() * 2 + 2.5 + "s";
        confetti.style.fontSize = Math.random() * 12 + 14 + "px";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}