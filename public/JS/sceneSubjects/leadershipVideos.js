import { LeadershipVideo } from './leadershipVideo.js';
import { TransparentVideo } from './transparentVideo.js'
export class LeadershipVideos{
    constructor(scene, THREE, TWEEN, camera, outroTween, anisotropy){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.camera = camera;
        this.outroTween = outroTween;
        this.anisotropy = anisotropy;
        this.introVideo = this.generateIntroVideo();
        this.firstVideoPlayed = false;
        this.outroVideo;
        this.isOutroAnimationInProgress = false;
        this.objects = this.generateLeadershipVideos();
        this.videoControlls = [];
        this.arrangeVideos();
    }

    generateIntroVideo(){
        return new TransparentVideo(this.scene, this.THREE, this.TWEEN, "jessicaPreLeadership", "../../ASSETS/TEXTURES/Copy of 003-5-pre-leadership 396x760-Alpha_VP9.webm", new this.THREE.Vector3(0,4,0), new this.THREE.Vector3(0,0,0), this.camera,  true, true, "jessicapreleadership", this.anisotropy);
    }

    generateOutroVideo(){
        return new TransparentVideo(this.scene, this.THREE, this.TWEEN, "jessicaPostLeadership", "../../ASSETS/TEXTURES/003-6-post-leadership 396x760-Alpha_VP9.webm", new this.THREE.Vector3(0,-1,-3), new this.THREE.Vector3(0,0,0), this.camera,  true, true, "jessicapostleadership", this.anisotropy);
    }

    generateBackbutton(){
        /*let button = document.createElement("button");
        button.className = "btn btn-primary";
        button.style.position = "absolute";
        button.style.top = 0;
        button.style.left = 0;
        document.querySelector("body").appendChild(button);
        button.addEventListener("click", ()=>{
            
        })*/
    }
    
    generateLeadershipVideos(){
        this.generateBackbutton();
        return [
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "fernando", "../../ASSETS/TEXTURES/Leadership videos/Copy of 01_Fernando_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/02_Fernando_Loop_2160X3200.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "danilo", "../../ASSETS/TEXTURES/Leadership videos/Copy of 03_Danilo_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/04_Danilo_loop_2160X3200.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "edson", "../../ASSETS/TEXTURES/Leadership videos/Copy of 05_Edson_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/06_Edson_loop_2160X3200.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "fabiana", "../../ASSETS/TEXTURES/Leadership videos/Copy of 07_Fabiana_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/08_Fabiana_loop_2160X3200.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "williams", "../../ASSETS/TEXTURES/Leadership videos/Copy of 09_Williams_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/10_Williams_loop_2160X3200.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "joan", "../../ASSETS/TEXTURES/Leadership videos/Copy of 11_Joan_1080x1600.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/12_Joan_loop_1080x1600.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "roberto", "../../ASSETS/TEXTURES/Leadership videos/Copy of 13_Roberto_1080x1600.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/14_Roberto_loop_1080x1600.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "alessandra", "../../ASSETS/TEXTURES/Leadership videos/Copy of 15_Alessandra_1080x1600.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/16_Alessandra_loop_1080x1600.mp4", this.anisotropy),
            new LeadershipVideo(this.scene, this.THREE, this.TWEEN, "daniela", "../../ASSETS/TEXTURES/Leadership videos/Copy of 17_Daniela_2160X3200.mp4", new this.THREE.Vector3(0,5,-40), new this.THREE.Vector3(0,0,0), this.camera, false, false, "ledarshipVideos", "../../ASSETS/TEXTURES/Leadership videos/18_Daniela_loop_1080x1600.mp4", this.anisotropy)
        ];
    }
    arrangeVideos(){
        let delay = 500;
        let offsetX = 50;
        let offsetZ = 0;
        this.objects.forEach((object, k)=>{
            if(k>0){
                if(k%2 == 0){
                    object.tweenToPosition(new this.THREE.Vector3(object.position.x + offsetX, object.position.y, object.position.z + offsetZ), delay);
                    delay*=k/2;
                    offsetX += 50;
                    if(k>3){
                        offsetZ+=40
                    }
                    if(k>5){
                        offsetZ+=10;
                        offsetX-=15;
                    }
                }else{
                    object.tweenToPosition(new this.THREE.Vector3(object.position.x - offsetX, object.position.y, object.position.z + offsetZ), delay);
                }
            }
        });
    }

    disarrangeVideos(){
        let delay = 500;
        this.objects.forEach((object, k)=>{
                object.tweenToPosition(new this.THREE.Vector3(this.objects[0].position.x, this.objects[0].position.y, this.objects[0].position.z), delay, true);
        })
    }

    replaceAllVideos(video){
        if(!this.firstVideoPlayed){
            this.firstVideoPlayed = true;
            this.objects.forEach(object=>{
                if(object != video){
                    object.placeholderVideo.pause();
                }
            })
        }        
    }
    
    exitLeadership(){
        this.disarrangeVideos();
        this.objects = [];
        this.outroVideo = this.generateOutroVideo();
    }

    update(){
        this.objects.forEach((object, i)=>{
            if(object.video.currentTime >= object.video.duration){
                if(this.objects[i+1] && this.objects[i+1].video.currentTime<=0.1){
                    object.videoControlls.object.visible = false;
                    this.objects[i+1].videoControlls.object.visible = true;
                    this.objects[i+1].tooglePlay();
                }else if(!this.objects[i+1]){
                    this.exitLeadership();
                }
            }
            object.update();
        })
        this.introVideo.update();
        if(this.outroVideo){
            this.outroVideo.update();
            if(!this.outroVideo.object.visible && !this.isOutroAnimationInProgress){
                this.isOutroAnimationInProgress = true;
                this.outroTween.start();
            }
        }
    }
}