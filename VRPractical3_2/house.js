class House{
    constructor(x, y, z, speed){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = speed;

        this.fall = false;
        
        this.obj = houseTemplate.cloneNode(true);
        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
        scene.append(this.obj);

        this.obj.addEventListener("click", ()=>{
            this.fall = true;
        })
        
    }
    crumble(){
        if(this.fall){
                this.y -= this.dy;
                this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
        }
    }
}