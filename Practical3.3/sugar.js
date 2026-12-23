class Sugar{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    this.obj = document.createElement("a-entity");

    let cube1 = document.createElement("a-box");
    cube1.setAttribute("src", "#sugar");
    cube1.setAttribute("position",{x:x,y:0.5,z:z});
    cube1.setAttribute("rotation", "0 45 0");
    this.obj.append(cube1);

    let cube2 = document.createElement("a-box");
    cube2.setAttribute("src", "#sugar");
    cube2.setAttribute("position",{x:x,y:1.5,z:z});
    cube2.setAttribute("rotation", "0 45 0");
    this.obj.append(cube2);

    let cube3 = document.createElement("a-box");
    cube3.setAttribute("src", "#sugar");
    cube3.setAttribute("position",{x:x,y:2.5,z:z});
    cube3.setAttribute("rotation", "0 45 0");
    this.obj.append(cube3);

    scene.append(this.obj);

  }

  shrink(){
    if(this.shrink){
      this.obj.setAttribute("scale")
      //VRLesson3_5cClasswork
    }
  }
}