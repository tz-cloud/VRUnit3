
let maze = [
  "gggggggggggggggggggggggg",
  "wwwwwwww-wwwwwwwwwwwwwww",
  "w-s-w----------w-------w",
  "w-w---w-wwwwww-w-www-w-w",
  "w-wwwww-w----w-w--sw-w-w",
  "w-------w-ww-w-w-wgwsw-w",
  "w-wwww----w------wwwww-w",
  "wsw----w-wwsww-w-----w-w",
  "wgw-wwww-wwwww-wwwww-w-w",
  "www-w----wswsw-----w-w-w",
  "w---wswwww-w-wwsw------w",
  "w-w-w---w-----w-wwswww-w",
  "w-w-s-w-w-----w-w------w",
  "wsw-wwwww-----wsw----sww",
  "wgw-----------wgw-------",
  "wwwwwwwwwwwwwwwwwwwwwwww",
];

let scene, camera, score, count = 0, coins = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  score = document.querySelector("#score");

  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "w"){
        new Wall(c,1,r);
      }
      else if(cols[c] == "g"){
        coins.push(new Gold(c,1,r));
      }else if(cols[c]=="s"){
        new Sugar(c,0,r);
      }
    }
  }

  setTimeout(loop,100);

  loop();
})

function loop(){
  for(let coin of coins){
    coin.float()
    if(distance(coin.obj, camera) < 0.5){
      count++;
      gold.disappear = true;
      score.setAttribute("value", `Gold: ${count}`);
      if(count == 50){
        exit.fall = true;
      }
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