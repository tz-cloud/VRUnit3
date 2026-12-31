let maze = [
  "wwwwwwww-wwwwwwwwwwwww",
  "w-b-w----------w-----w",
  "w-w---w-wwwwww-w-wwwbw",
  "w-wwwww-w----w-w-b-w-w",
  "w-------w-wwbw-w-w-w-w",
  "wbwwww-ww-w------wwwww",
  "w-w----w--w-ww-w-----w",
  "w-w-wwww-ww-ww-wwwww-w",
  "www-w--------w-------w",
  "w---wbwwwwwwbww-w-wwww",
  "wbw-----------w-w----w",
  "w-wwwwwwwwwww-w---ww-w",
  "w-----------w---w-w--e",
  "wwwwwwwwwwwwwwwwwwwwww",
];

let scene, goldCoins = [], collected=0, max=0;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");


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
        max++;
      }else if(cols[c]=="b"){
        new Block(c,0,r);
      }else if(cols[c]=="e"){
        new Exit(c,1,r);
      }
    }
  }
  loop();
})

function loop(){
  for(let gold of goldCoins){
    gold.float();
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