export class TransparentVideo{
    constructor(scene, THREE, TWEEN, id, path, position, rotation, camera, autoplay, isDisappearing, name, anisotropy){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.id = id;
        this.path = path;
        this.video;
        this.position = position;
        this.rotation = rotation;
        this.camera = camera;
        this.autoplay = autoplay;
        this.isDisappearing = isDisappearing;
        this.name = name;
        this.light;
        this.anisotropy = anisotropy;
        this.object = this.generateTransparentVideo();
    }

    generateTransparentVideo(){
        this.video = document.createElement("video");
        this.video.id = this.id;
        this.video.width = "300";
        this.video.height = "300";
        //this.video.muted = "muted";
        this.video.autoplay = "autoplay";
        this.video.play();
        if(!this.autoplay){
            this.video.pause();
        }
        //this.video.muted = false;
        this.video.volume = "1"
        const source = document.createElement("source");
        source.src = this.path;
        source.type = "video/mp4";
        this.video.appendChild(source);
        document.querySelector("body").appendChild(this.video);
        const geometry = new this.THREE.PlaneGeometry( 42, 80 );
        const texture = new this.THREE.VideoTexture( this.video );
        texture.format = this.THREE.RGBEFormat;
        texture.anisotropy = this.anisotropy;
        const material = new this.THREE.MeshLambertMaterial( {map: texture, side: this.THREE.DoubleSide, transparent: true, color: 0xffffff} );
        material.map.encoding = this.THREE.sRGBEncoding;
        material.map.gammaOutput = true;
        //material.map.gammaFactor = 2.2;
        material.map.anisotropy = 1;
        material.map.minFilter = this.THREE.LinearFilter;
        const plane = new this.THREE.Mesh( geometry, material );
        plane.position.set(this.position.x, this.position.y, this.position.z);
        plane.rotation.set(this.rotation.x, this.rotation.y, this.rotation.z);
        plane.name = this.name
        plane.frustumCulled = false;
        plane.renderOrder = 1;
        plane.userData = this;
        console.log(plane);
        this.scene.add( plane );
        return plane;
    }

    dissaper(){
        if(this.object.visible && this.video.currentTime >= this.video.duration){
            this.object.visible = false;
            this.object.scale.set(0,0,0);
        }
    }
    
    tweenToPosition(finalPosition, delay, toRemove){
        let initialSetup = new this.THREE.Vector3(this.object.position.x, this.object.position.y, this.object.position.z);
        new this.TWEEN.Tween(initialSetup)
                .to(finalPosition)
                .delay(delay)
                .onUpdate(()=>{
                    this.object.position.set(initialSetup.x, initialSetup.y, initialSetup.z);
                    this.object.lookAt(this.camera.position.x, this.camera.position.y, this.camera.position.z);
                })
                .onComplete(()=>{
                    this.object.lookAt(this.camera.position.x, this.camera.position.y, this.camera.position.z);
                    if(toRemove){
                        this.object.visible = false;
                    }
                })
                .start();
    }

    tooglePlay(){
        if(this.video.paused){
            this.video.play();
        }else{
            this.video.pause();
        }
    }

    update(){
        let position = new this.THREE.Vector3();
        this.camera.getWorldPosition(position);
        this.object.lookAt(position.x, position.y, position.z);
        if(this.isDisappearing){
            this.dissaper();
        }  
    }
}