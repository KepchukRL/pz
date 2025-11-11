let currentSlide = 0;
const totalSlides = 4;
const slider = document.querySelector('.slider');
let autoSlideInterval;

function showSlide(index) {
  const offset = -index * 1180; 
  slider.style.transform = `translateX(${offset}px)`;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 15000); 
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

startAutoSlide();

document.querySelector('.slider-container').addEventListener('mouseenter', stopAutoSlide);

document.querySelector('.slider-container').addEventListener('mouseleave', startAutoSlide);