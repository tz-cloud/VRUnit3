class Tree{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.r = 0;
        this.dr = 2;
        this.rotate = false;
        
        this.obj = document.createElement("a-entity");
        this.obj.setAttribute("position", {x:x, y:y, z:z});

        let leaf = document.createElement("a-icosahedron");
        leaf.setAttribute("color","#a1c156");
        leaf.setAttribute("position",{x:0,y:3.5,z:0});
        leaf.setAttribute("radius", 1.5);
        this.obj.append(leaf);

        let trunk = document.createElement("a-cylinder");
        trunk.setAttribute("color", "#492c2e");
        trunk.setAttribute("position",{x:0,y:1.5,z:0});
        trunk.setAttribute("radius", 0.2);
        trunk.setAttribute("height", 3);
        this.obj.append(trunk);

        scene.append(this.obj);

        this.obj.addEventListener("click", ()=>{
            this.rotate = true;
        })
    }
    fall(){
        //needs to be fixed
        if(this.rotate){
            if(this.r > -90){
            this.r -= this.dr;
            this.obj.setAttribute("rotation",{x:this.r, y:0, z: 0});
            }else{
            this.rotate = false;
            }
        }
    }
}