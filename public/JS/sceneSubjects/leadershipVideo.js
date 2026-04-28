
import { UIVideoControlls } from "./videoControll.js";
import { VideoProgressBar } from "./videoProgressBar.js";
import { videoUIButton } from "./videoUIButtons.js";
export class LeadershipVideo{
    constructor(scene, THREE, TWEEN, id, path, position, rotation, camera, autoplay, isDisappearing, name, placeholderVideoPath, anisotropy){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.videoControlls;
        this.progressBar;
        this.id = id;
        this.path = path;
        this.video;
        this.placeholderVideoPath = placeholderVideoPath;
        this.placeholderVideo;
        this.position = position;
        this.rotation = rotation;
        this.camera = camera;
        this.autoplay = autoplay;
        this.isDisappearing = isDisappearing;
        this.name = name;
        this.light;
        this.anisotropy = anisotropy;
        this.object = this.generateLeadershipVideo();
        this.attachVideoControls(this.video, this.id);
    }

    generateLeadershipVideo(){
        this.placeholderVideo = document.createElement("video");
        this.placeholderVideo.id = "placeholder-"+this.id;
        this.placeholderVideo.width = "300";
        this.placeholderVideo.height = "300";
        //this.placeholderVideo.muted = "muted";
        this.placeholderVideo.autoplay = "autoplay";
        this.placeholderVideo.imageSmoothinhEnable = true;
        this.placeholderVideo.loop = true;
        this.placeholderVideo.play();
        //this.placeholderVideo.muted = false;
        this.placeholderVideo.volume = "1"
        const placeholderSource = document.createElement("source");
        placeholderSource.src = this.placeholderVideoPath;
        placeholderSource.type = "video/mp4";
        this.placeholderVideo.appendChild(placeholderSource);
        document.querySelector("body").appendChild(this.placeholderVideo);
        this.video = document.createElement("video");
        this.video.id = this.id;
        this.video.width = "300";
        this.video.height = "300";
        //this.video.muted = "muted";
        this.video.autoplay = "autoplay";
        this.video.imageSmoothinhEnable = true;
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
        const texture = new this.THREE.VideoTexture( this.placeholderVideo );
        texture.anisotropy = this.anisotropy;
        texture.format = this.THREE.RGBAFormat;
        const material = new this.THREE.MeshBasicMaterial( {map: texture, side: this.THREE.DoubleSide, transparent: true} );
        material.map.encoding = this.THREE.sRGBEncoding;
        material.map.gammaOutput = true;
        material.map.gammaFactor = 2.2;
        material.map.anisotropy = 1;
        material.map.minFilter = this.THREE.LinearFilter;
        const plane = new this.THREE.Mesh( geometry, material );
        plane.position.set(this.position.x, this.position.y, this.position.z);
        plane.rotation.set(this.rotation.x, this.rotation.y, this.rotation.z);
        plane.name = this.name
        plane.renderOrder = 1;
        plane.userData = this;
        this.scene.add( plane );
        
        return plane;
    }

    dissaper(){
        if(this.object.visible && this.video.currentTime >= this.video.duration)
            this.object.visible = false;
    }
    
    tweenToPosition(finalPosition, delay, toRemove){
        let initialSetup = new this.THREE.Vector3(this.object.position.x, this.object.position.y, this.object.position.z);
        new this.TWEEN.Tween(initialSetup)
                .to(finalPosition)
                .delay(delay)
                .onStart(()=>{
                    this.object.children[0].position.y -= 1.5 * delay/1000;
                })
                .onUpdate(()=>{
                    this.object.position.set(initialSetup.x, initialSetup.y, initialSetup.z);
                    this.object.lookAt(this.camera.position.x, this.camera.position.y, this.camera.position.z);
                })
                .onComplete(()=>{
                    this.object.lookAt(this.camera.position.x, this.camera.position.y, this.camera.position.z);

                    if(toRemove){
                        this.object.visible = false;
                        this.scene.remove(this.object);
                        this.video.remove();
                        this.video = null;
                        this.placeholderVideo.remove();
                        this.placeholderVideo = null;
                    }
                })
                .start();
    }

    tooglePlay(){
        if(this.video.paused){
            if(this.object.material.map.image.currentSrc == this.placeholderVideo.firstChild.src){
                this.object.material.map = new this.THREE.VideoTexture( this.video );
                this.object.material.map.anisotropy = this.anisotropy;
            }            
            this.video.play();
        }else{
            this.video.pause();
        }
    }
    attachVideoControls(videoObject, videoId){
        this.videoControlls = new UIVideoControlls(this.object, this.THREE, videoObject, new this.THREE.Vector3(0,-28,30), {x: 33, y: 7});
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(-13.2,0,0.1), 4, "repeat-video", "../../ASSETS/TEXTURES/UIElements/RELOAD.png", ()=>{
            document.getElementById(videoId).currentTime = 0.1;
        } );
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(-9.075,0,0.1), 4, "pause-video", "../../ASSETS/TEXTURES/UIElements/PAUSE.png", ()=>{
            let obj = this.videoControlls.object.getObjectByName("pause-video");
            this.tooglePlay();
            if(document.getElementById(videoId).paused){
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/PAUSE.png");
                obj.material.map = bgTexture;
            }
            else{
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/PLAY.png");
                obj.material.map = bgTexture;
            }
        } );
        this.progressBar = new VideoProgressBar(this.videoControlls.object, this.THREE, new this.THREE.Vector3(0.61875,0,-0.1), {x: 10.3125, y: 0.5}, document.getElementById(videoId))
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(13.2,0,0.1), 4, "mute-video", "../../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png", ()=>{
            let obj = this.videoControlls.object.getObjectByName("mute-video");
            if(document.getElementById(videoId).volume == 1){
                document.getElementById(videoId).volume = 0;
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/VOLUMNE_ON.png");
                obj.material.map = bgTexture;
            }else{
                document.getElementById(videoId).volume = 1;
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png");
                obj.material.map = bgTexture;
            }
        } );
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(9.075,0,0.1), 4, "close-video", "../../ASSETS/TEXTURES/UIElements/CLOSE.png", ()=>{
            document.getElementById(videoId).currentTime = document.getElementById(videoId).duration;
        } );
        this.videoControlls.object.visible = false;
        /*if(this.id != "fernando"){
            this.videoControlls.object.visible = false;
        }*/
    }
    update(){
        if(this.progressBar){
            this.progressBar.update();
        }
        this.object.lookAt(this.camera.position.x, this.camera.position.y, this.camera.position.z);
        if(this.isDisappearing){
            this.dissaper();
        }  
    }
}