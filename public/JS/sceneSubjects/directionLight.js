export class DirectionLight{
    constructor(scene, THREE, color){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateDirectionLight(color);
    }

    generateDirectionLight(color){
        const light = new this.THREE.PointLight( color, 1, 200 );
        light.position.set(0, 50, 50);
        //light.castShadow = true;
        this.scene.add(light);
        //const helper = new this.THREE.DirectionalLightHelper( light, 5000 );
        //this.scene.add( helper );
        //light.shadow.bias = -0.0001;
        light.shadow.mapSize.width = 1024 * 4;
        light.shadow.mapSize.height = 1024 * 4;
        return light
    }

    update(){        
    }
}