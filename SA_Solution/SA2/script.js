const carousel = document.getElementById("amazonCarousel");
const dots = document.querySelectorAll(".dot");
const totalSlides = carousel.children.length;

let index = 0;
let interval;

//Activity 1

// Slide only
function showSlide() {
  carousel.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % totalSlides;
  showSlide();
}

// Auto play
function startAuto() {
  interval = setInterval(nextSlide, 4000);
}

// Init
startAuto();

//Activity 2
function prevSlide() {
  index = (index - 1 + totalSlides) % totalSlides;
  showSlide();
}
//update in HTML when arraow button click

