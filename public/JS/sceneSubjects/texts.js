export class Texts{
    constructor(scene, THREE, position, path, size, name){
        this.scene = scene;
        this.THREE = THREE;
        this.position = position;
        this.path = path;
        this.size = size;
        this.name = name;
        this.object = this.generateTexts();
    }

    generateTexts(){
        const geometry = new this.THREE.PlaneGeometry( this.size.x, this.size.y );
        const loader = new this.THREE.TextureLoader();
        const bgTexture = loader.load(this.path);
        const material = new this.THREE.MeshBasicMaterial( {transparent: true, side: this.THREE.DoubleSide, map: bgTexture} );
        const textPlane = new this.THREE.Mesh( geometry, material );
        textPlane.position.set(this.position.x, this.position.y, this.position.z);
        textPlane.name = this.name;
        textPlane.renderOrder = 50;
        this.scene.add(textPlane);
        return textPlane;
    }

    update(){
    }
}