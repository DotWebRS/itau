
export class VideoProgressBar{
    constructor(scene, THREE, progressBarPosition, size, video){
        this.scene = scene;
        this.THREE = THREE;
        this.video = video;
        this.fullLengthPlane;
        this.progressPlane;
        this.progressCircle;
        this.progressBarPosition = progressBarPosition;
        this.size = size;
        this.timeElapsed;
        this.timeRemaining;
        this.object = this.generateVideoProgressBar();
    }

    generateVideoProgressBar(){
        let vidPercent = this.video.currentTime*100/this.video.duration;
        let initSize = vidPercent * this.size.x/100;
        const group = new this.THREE.Group();
        group.position.set(this.progressBarPosition.x, this.progressBarPosition.y, this.progressBarPosition.z);
        this.fullLengthPlane;
        const geometry = new this.THREE.PlaneGeometry(this.size.x,this.size.y);
        const material = new this.THREE.MeshBasicMaterial( {side: this.THREE.DoubleSide, color: 0xd0d2cf} );
        this.fullLengthPlane = new this.THREE.Mesh( geometry, material );
        group.add(this.fullLengthPlane);
        const geometry1 = new this.THREE.PlaneGeometry(initSize,this.size.y);
        const material1 = new this.THREE.MeshBasicMaterial( {side: this.THREE.DoubleSide, color: 0xffffff} );
        this.progressPlane = new this.THREE.Mesh( geometry1, material1 );
        this.progressPlane.position.x = -this.size.x/2;
        this.progressPlane.position.z += 0.1;
        group.add(this.progressPlane);
        const geometry2 = new this.THREE.CircleGeometry( 0.7, 32 );
        this.progressCircle = new this.THREE.Mesh( geometry2, material1 );
        this.progressCircle.position.set(initSize-this.size.x/2,0,0.15);
        group.add(this.progressCircle);
        this.scene.add(group);
        return group;
    }
    update(){
        if(this.video.duration > this.video.currentTime){
            let vidPercent = this.video.currentTime*100/this.video.duration;
            let initSize = vidPercent * this.size.x/100;
            const geometry = new this.THREE.PlaneGeometry(initSize,this.size.y);
            this.progressPlane.geometry = geometry;
            this.progressPlane.position.x = initSize/2 - this.size.x/2;
            this.progressCircle.position.x = initSize - this.size.x/2;
        }
    }
}