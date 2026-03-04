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
  updateDots();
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
  updateDots();
}
//update in HTML when arraow button click

//activity 3
// Dot click
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    index = Number(dot.dataset.slide);
    showSlide();
    updateDots();
  });
});

// Dots only
function updateDots() {
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}
