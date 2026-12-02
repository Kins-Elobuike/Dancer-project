document.addEventListener('keydown', event => {
  if (event.key === "ArrowLeft") {moveLeft();}
  if (event.key === "ArrowRight") {moveRight();}
})

let character = document.getElementById("character");
let image = document.getElementById('boy');

function myUpdate() {
  setInterval(() => {
    if (image.src.match('leftrun.png')){
      image.src = 'rightrun.png';
    } else {
        image.src = 'leftrun.png';
    }
  }, 300);
}
myUpdate();

function moveLeft(){
  let left = parseInt(window.getComputedStyle(character).getPropertyValue('left'))
  left -= 100;
  if (left >= 0 {
      character.style.left = left + 'px';
  }
}

function moveRight() {
  let left = parseInt(window.getCompulsoryStyle(character).getPropertyValue('left'))
  left += 100;
  if(left<)
