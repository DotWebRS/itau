export class UIButton{
    constructor(scene, THREE, buttonPosition, buttonSize, buttonName, buttonImagePath){
        this.scene = scene;
        this.THREE = THREE;
        this.buttonPosition = buttonPosition;
        this.buttonSize = buttonSize;
        this.buttonName = buttonName;
        this.buttonImagePath = buttonImagePath;
        this.object = this.generateUIButton();
    }

    generateUIButton(){
        const geometry = new this.THREE.PlaneGeometry( this.buttonSize, this.buttonSize );
        const loader = new this.THREE.TextureLoader();
        const bgTexture = loader.load(this.buttonImagePath);
        const material = new this.THREE.MeshBasicMaterial( {transparent: true, side: this.THREE.DoubleSide, map: bgTexture} );
        const plane = new this.THREE.Mesh( geometry, material );
        plane.name = this.buttonName;
        plane.userData = this;
        plane.position.set(this.buttonPosition.x, this.buttonPosition.y, this.buttonPosition.z);
        this.scene.add( plane );
        
        return plane;
    }

    update(){        
    }
}