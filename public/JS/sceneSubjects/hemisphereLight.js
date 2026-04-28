export class HemisphereLight{
    constructor(scene, THREE, color){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateHemisphereLight(color);
    }

    generateHemisphereLight(color){
        const light = new this.THREE.HemisphereLight( 0xffffff, 0x000000, 0.7 ); // soft white light b85233
        light.position.y = 0;
        const helper = new this.THREE.HemisphereLightHelper( light, 5 );
        //this.scene.add( helper );
        this.scene.add( light );
        return light
    }

    update(){        
    }
}