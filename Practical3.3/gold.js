class Gold{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 1;
    this.disappear = false;

    this.obj = document.createElement("a-cylinder");
    this.obj.setAttribute("color", "#D4AF37");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("height", 0.1);
    this.obj.setAttribute("radius", 0.25);
    this.obj.setAttribute("opacity", 1);
    this.obj.setAttribute("rotation", "90 0 0");
    scene.append(this.obj);

  }
  float(){
    this.y += this.dy;
    this.obj.setAttribute("rotation",{x:90, y:this.y, z:0});
  }
  disappear(){
    if(this.disappear){
      this.obj.setAttribute("opacity", 0);
    }
  }
}