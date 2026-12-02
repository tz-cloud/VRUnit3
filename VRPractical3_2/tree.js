class Tree{
    constructor(x,y,z,r){
        this.x = x;
        this.y = y;
        this.z = y;
        this.r = r;
        this.dr = 1;
        this.rotate = false;
        
        this.obj = document.createElement("a-entity");

        let leaf = document.createElement("a-icosahedron");
        leaf.setAttribute("color","#a1c156");
        leaf.setAttribute("position",{x:x,y:3.5,z:z});
        leaf.setAttribute("radius", 1.5);
        this.obj.append(leaf);

        let trunk = document.createElement("a-cylinder");
        trunk.setAttribute("color", "#492c2e");
        trunk.setAttribute("position",{x:x,y:1.5,z:z});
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
            this.r += this.dr;
            }else{
            this.r = 90;
            }
            this.obj.setAttribute("rotation",{x:this.r, y:0, z: 0});
        }
    }
}