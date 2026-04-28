
export class PieProgress{
    constructor(scene, THREE, position, radius, thetaEnd){
        this.scene = scene;
        this.THREE = THREE;
        this.position = position;
        this.radius = radius;
        this.thetaEnd = thetaEnd;
        this.object = this.generatePieProgress();
    }

    generatePieProgress(){
        const geometry = new this.THREE.CircleGeometry( this.radius, 32, 1.575, this.thetaEnd );
        const material = new this.THREE.MeshBasicMaterial( {side: this.THREE.DoubleSide, color: 0xff8427} );
        let pieProgress = new this.THREE.Mesh( geometry, material );
        pieProgress.position.set(this.position.x, this.position.y, this.position.z);
        pieProgress.userData = this;
        this.scene.add( pieProgress );
        
        return pieProgress;
    }

    changeGeometry(thetaEnd){
        const geometry = new this.THREE.CircleGeometry( this.radius, 32, 1.575, thetaEnd );
        this.thetaEnd = thetaEnd;
        this.object.geometry = geometry;
    }

    update(){
    }
}