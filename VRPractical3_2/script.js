let scene, trees = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");

  //left side of sidewalk
  for(let i = 0; i < 10; i++){
    let x = rnd(-10,10);
    let r = rnd(-60,90);
    let tree = new Tree(x, 0 , -1, r);
  }

  //right side of sidewalk
  for(let i = 0; i < 10; i++){
    let x = rnd(-10,10);
    let r = rnd(-60,90);
    let tree = new Tree(x, 0 , -13.3, r);
  }

      
  loop();
})

function loop(){

    
  window.requestAnimationFrame(loop);
}