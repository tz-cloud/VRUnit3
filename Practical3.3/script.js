let maze = [
  "wwwwwwww-wwwwwwwwwwwww",
  "w-p-w----------w-----w",
  "w-w---w-wwwwww-w-www-w",
  "w-wwwww-w----w-w---w-w",
  "w-------w-ww-w-w-wpwpw",
  "w-wwww----w------wwwww",
  "w-w----w-wwpww-w-----w",
  "wpw-wwww-wwwww-wwwww-w",
  "www-w----wpwpw-------w",
  "w---wpwwww-w-wwpw-wwww",
  "wpw-----------www-----",
  "wwwwwwwwwwwwwwwwwwwwww",
];

let scene, goldCoins = [], camera, count;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  count = document.querySelector("#count");

  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "w"){
        new Wall(c,1,r);
      }
      else if(cols[c] == "-"){
        let gold = new Gold(c,1,r);
        goldCoins.push(gold);
      }else if(cols[c]=="p"){
        new Play(c,0,r);
      }
    }
  }

  setTimeout(loop,100);

  loop();
})

function loop(){
  for(let gold of goldCoins){
    gold.float();
    if(distance(gold.obj,camera) < 1){
      count++;
      gold.remove();
    }
    
  }

  window.requestAnimationFrame( loop );
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}