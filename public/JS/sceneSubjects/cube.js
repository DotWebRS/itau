
export class Cube{
    constructor(scene, THREE){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateCube();
    }

    generateCube(){
        const geometry = new this.THREE.BoxGeometry( 1, 1, 1 );
        const material = new this.THREE.MeshBasicMaterial( {color: 0x00ff00} );
        const cube = new this.THREE.Mesh( geometry, material );
        this.scene.add( cube );
        
        return cube;
    }

    update(){        
        this.object.rotation.x += Math.PI/300;
        this.object.rotation.y += Math.PI/300;
        this.object.rotation.z += Math.PI/300;
    }
}