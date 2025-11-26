const boxes = document.querySelectorAll(".box");
const body = document.body;

function randomColor() {
  return `rgb(${rand()}, ${rand()}, ${rand()})`;
}

function rand() {
  return Math.floor(Math.random() * 256);
}

function randomGradient() {
  return `linear-gradient(${Math.floor(Math.random()*360)}deg, ${randomColor()}, ${randomColor()})`;
}

boxes.forEach((box, index) => {
  if (index < 4) {
    box.addEventListener("click", () => {
        const color = randomColor();
        box.style.background = color;
        body.style.backgroundImage = `linear-gradient(0deg, ${color}, ${color})`;
    });
  } else {
    box.addEventListener("click", () => {
        const gradient = randomGradient();
        box.style.background = gradient;
        body.style.backgroundImage = gradient;
    });
  }
});
