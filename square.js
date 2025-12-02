const nextBtn = document.getElementById("next");
const resetBtn = document.getElementById("reset");
const gameBox = document.getElementById("gameBox");
const createBox = document.getElementById("createBox");

nextBtn.addEventListener("click", createElement);
resetBtn.addEventListener("click", resetAll);

function randomColor() {
  return "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, "0");
}

function createElement() {
  const newElem = document.createElement("div");
  newElem.classList.add("new");
  newElem.style.background = randomColor();
  
  const start = createBox.getBoundingClientRect();
  const gameRect = gameBox.getBoundingClientRect();
  const startX = start.left - gameRect.left;
  const startY = start.top - gameRect.top;

  newElem.style.left = startX + "px";
  newElem.style.top = startY + "px";
  gameBox.appendChild(newElem);

  setTimeout(() => {
    const maxX = gameBox.clientWidth - newElem.clientWidth;
    const maxY = gameBox.clientHeight - newElem.clientHeight;

    const targetX = Math.random() * maxX;
    const targetY = Math.random() * maxY;
    newElem.classList.add("move");
    newElem.style.left = targetX + "px";
    newElem.style.top = targetY + "px";
  },500);
}

function resetAll() {
  const elems = Array.from(document.querySelectorAll(".new"));
  const start = createBox.getBoundingClientRect();
  const gamePosition = gameBox.getBoundingClientRect();
  const startX = start.left - gamePosition.left;
  const startY = start.top - gamePosition.top;
  elems.forEach((el, id) => {
    setTimeout(() => {
      el.classList.remove("move");
      el.classList.add("return");
      el.style.left = startX + "px";
      el.style.top = startY + "px";
      setTimeout(() => {
        el.remove()
      }, 900);

    }, id * 100);
  });
}
