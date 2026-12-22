class Exit{
    constructor(x, y, z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 1;
        this.fall = false;

        this.obj = document.createElement("a-box");
        this.obj.setAttribute("src", "#exit");
        this.obj.setAttribute("repeat", "1 3");
        this.obj.setAttribute("position",{x:x,y:y,z:z});
        this.obj.setAttribute("height", 3);

    }
    fall(){

    }
}