export class UIVideoControlls{
    constructor(scene, THREE, videoPlane, position, size){
        this.scene = scene;
        this.THREE = THREE;
        this.videoPlane = videoPlane;
        this.size = size;
        this.position = position;
        this.object = this.generateUIVideoControlls();
    }
    generateUIVideoControlls(){
        const group = new this.THREE.Group();
        group.name = "VideoUIControlls";
        group.position.set(this.position.x, this.position.y, this.position.z);
        const geometry = new this.THREE.PlaneGeometry(this.size.x,this.size.y);
        const loader = new this.THREE.TextureLoader();
        const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/videoControllsBG.png");
        const material = new this.THREE.MeshBasicMaterial( {transparent: true, side: this.THREE.DoubleSide, map: bgTexture, opacity: 0.6} );
        const plane = new this.THREE.Mesh( geometry, material );
        plane.position.z= 0;
        group.add(plane);
        group.renderOrder = 5;
        this.scene.add(group);
        return group;
    }

    update(){     
    }
}