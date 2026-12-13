const slideImages = [
    "images/PucukRupa.png",
    "images/SyalTenun.png",
    "images/Songket.png",
    "images/Tanjak.png",
    "images/Peci.png"
];

let currentSlide = 0;
const sliderImage = document.getElementById("sliderImage");
const dots = document.querySelectorAll(".dot");

function changeSlide(index) {
    if (!sliderImage) return;
    currentSlide = index;
    sliderImage.style.opacity = 0;

    setTimeout(() => {
        sliderImage.src = slideImages[currentSlide];
        sliderImage.style.opacity = 1;
    }, 150);

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

function nextSlide() {
    if (!sliderImage) return;
    let next = (currentSlide + 1) % slideImages.length;
    changeSlide(next);
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}