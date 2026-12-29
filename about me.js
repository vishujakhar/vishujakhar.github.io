// ===== 1. TYPING ANIMATION =====

const text = "Computer Science Student | Aspiring Developer";

let index = 0;

function typeEffect() {

    const typingElement = document.getElementById("typing");

    if (index < text.length) {

        typingElement.textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 75);

    }

}

typeEffect();


// ===== 2. LIVE DATE AND TIME =====

function updateClock() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    document.getElementById("clock").textContent =
        now.toLocaleString("en-IN", options);

}

setInterval(updateClock, 1000);

updateClock();


// ===== 3. SCROLL REVEAL =====

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

sections.forEach(function (section) {

    observer.observe(section);

});


// ===== 4. WELCOME MESSAGE =====

window.addEventListener("load", function () {

    console.log("Welcome to Vijeta's Portfolio!");

});