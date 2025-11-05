function showSlide(n) {
  let slides = document.querySelectorAll(".slide");
  slides.forEach(slide => slide.classList.remove("active"));
  document.getElementById("slide" + n).classList.add("active");
}
function typeEffect(element, speed = 80) {
  const text = element.textContent;
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

window.addEventListener('load', () => {
  const typingElements = document.querySelectorAll('#slide1 .typing');
  typingElements.forEach(el => typeEffect(el, 80));
});
