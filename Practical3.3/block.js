class Block{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.5;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("src", "#block");
    this.obj.setAttribute("repeat", "1 3");
    this.obj.setAttribute("position",{x:x,y:1,z:z});
    this.obj.setAttribute("height", 3);

    scene.append(this.obj);
  }
}