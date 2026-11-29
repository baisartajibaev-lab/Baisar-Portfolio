// БАШКЫ БАСКЫЧ
const button = document.querySelector("#home button");

button.addEventListener("click", function() {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});

// МЕНЮНУН ШИЛТЕМЕЛЕРИ
const menuLinks = document.querySelectorAll(".navbar a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Меню басылды: " + link.textContent);
    });
});

// САЙТ АЧЫЛГАНДА
window.addEventListener("load", function() {
    console.log("Baisar портфолиосуна кош келиңиз!");
});
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

// Менюдагы шилтемени басканда жабылат
navMenu.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Рахмат! Билдирүүң ийгиликтүү кабыл алынды!");

    contactForm.reset();

});
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB");

    document.getElementById("clock").textContent = time;
}

updateClock();
setInterval(updateClock, 1000);
const typingText = "Frontend менен иштөө";
let typingIndex = 0;

function typeEffect() {
    if (typingIndex < typingText.length) {
        document.getElementById("typing").textContent +=
            typingText.charAt(typingIndex);

        typingIndex++;
        setTimeout(typeEffect, 120);
    }
}

typeEffect();