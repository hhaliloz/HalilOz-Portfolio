// script.js

// Dynamic text rotation for the "Hedefim" section
const texts = document.querySelectorAll('.dynamic-text .animated');
let index = 0;

function rotateText() {
    texts.forEach((text, i) => {
        text.style.display = i === index ? 'block' : 'none';
    });
    index = (index + 1) % texts.length;
}

setInterval(rotateText, 3000);

// Smooth scroll for project links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
