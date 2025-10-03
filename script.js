let currentIndex = 0; 
const slides = document.querySelector('.slides'); 
const totalSlides = document.querySelectorAll('.slide').length; // number of slides

// When Next button is clicked
document.getElementById('nextBtn').addEventListener('click', () => {
  if (currentIndex < totalSlides - 1) { 
    currentIndex++; // go forward by 1
  }
  slides.style.transform = "translateX(-" + (currentIndex * 300) + "px)";
});

// When Prev button is clicked
document.getElementById('prevBtn').addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--; // go backward by 1
  }
  slides.style.transform = "translateX(-" + (currentIndex * 300) + "px)";
});


const fontSelect = document.getElementById('fontSelect');
fontSelect.addEventListener('change', () => {
  // get current slide
  let currentSlide = document.querySelectorAll('.slide')[currentIndex];
  let text = currentSlide.querySelector('p');
  text.style.fontFamily = fontSelect.value;
});