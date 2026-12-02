let rnd = (l,u) => Math.random()*(u-l) + l;
let scene, trees = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");

  //left side of sidewalk
  let x1 = -22;
  for(let i = 0; i < 5; i ++){
    let r = rnd(10,90);
    let tree = new Tree(x1 += 10, 0 , 0, r);
    trees.push(tree);
  }

  //right side of sidewalk
  let x2 = -23.5;
  for(let i = 0; i < 5; i ++){
    let r = rnd(10,90);
    let tree = new Tree(x2 += 10, 0 , -13.3, r);
    trees.push(tree);
  }

      
  loop();
})

function loop(){
  for(tree of trees){
    tree.fall();
  }
    
  window.requestAnimationFrame(loop);
}