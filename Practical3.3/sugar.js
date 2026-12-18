class Sugar{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("src", "#sugar");
    this.obj.setAttribute("position",{x:x,y:0.5,z:z});
    this.obj.setAttribute("rotation", "0 45 0");
    scene.append(this.obj);

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("src", "#sugar");
    this.obj.setAttribute("position",{x:x,y:1.5,z:z});
    this.obj.setAttribute("rotation", "0 30 0");
    scene.append(this.obj);

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("src", "#sugar");
    this.obj.setAttribute("position",{x:x,y:2.5,z:z});
    this.obj.setAttribute("rotation", "0 60 0");
    scene.append(this.obj);

  }
}