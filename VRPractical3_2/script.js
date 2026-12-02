let rnd = (l,u) => Math.random()*(u-l) + l;
let scene, trees = [ ], houseTemplate, houses = [ ], snowmen = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  houseTemplate = document.getElementById("house");

  //left side of sidewalk
  let x1 = -22;
  for(let i = 0; i < 5; i ++){
    let tree = new Tree(x1 += 10, 0 , -1);
    trees.push(tree);
  }

  //right side of sidewalk
  let x2 = -23.5;
  for(let i = 0; i < 5; i ++){
    let tree = new Tree(x2 += 10, 0 , -14);
    trees.push(tree);
  }

  houses.push(new House(-15, 0, -28, rnd(0.1, 0.5)));
  houses.push(new House(0, 0, -28, rnd(0.1, 0.5)));
  houses.push(new House(15, 0, -28, rnd(0.1, 0.5)));

  for(let i = 0; i < 20; i++){
    let snowman = new Snowman(rnd(-20,20), rnd(-10, 0), rnd(0.5, 5));
    snowmen.push(snowman);
  }

  loop();
})

function loop(){
  for(tree of trees){
    tree.fall();
  }
  for(let house of houses){
    house.crumble();
  }
  for(let snowman of snowmen){
    snowman.spin();
  }
    
  window.requestAnimationFrame(loop);
}