export class AmbientLight{
    constructor(scene, THREE, color){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateAmbientLight(color);
    }

    generateAmbientLight(color){
        const light = new this.THREE.AmbientLight( color ); // soft white light
        this.scene.add( light );
        return light
    }

    update(){        
    }
}