import { UIVideoControlls } from "./videoControll.js";
import { VideoProgressBar } from "./videoProgressBar.js";
import { videoUIButton } from "./videoUIButtons.js";

export class Stage{
    constructor(scene, THREE, TWEEN, FBXLoader, position, rotation, scale, path, MSM){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.progressBar;
        this.position = position;
        this.rotation = rotation;
        this.ceilingNames = ["Object023","Object022", "Object018",  "Object027", "Object021","Object019","Object020"];
        this.floorNames = ["Object028", "Object016", "Object017", "Object024", "Object025" ,"Object026"];
        this.windowWalls = ["Object004", "Object005", "Object007", "Object008", "Object010", "Object011", "Object006", "Object009", "Object012", "Object013", "Object014", "Object015"]
        this.wallsNames = ["Object", "Object001", "Object002", "Object003"];
        this.videoWall = "Object001";
        this.planeForVideo;
        this.planeForVideoPrevMaterial;
        this.videoPlane;
        this.videoPlaneMaterials;
        this.videoControlls;
        this.mainStageManager = MSM;
        this.object;
        this.generateStage(FBXLoader, position, rotation, scale, path)
    }

    generateStage(FBXLoader, position, rotation, scale, path){
        const loader = new FBXLoader();
        loader.load(
            // resource URL
            path,
            // called when the resource is loaded
            ( model ) => {
                model.scale.set(scale.x, scale.y, scale.z)
                model.position.set(position.x, position.y, position.z);
                model.rotation.set(rotation.x, rotation.y, rotation.z);
                model.renderOrder = 30;
                model.traverse((child) => {
                    if(child.isMesh){
                        child.renderOrder = 30;
                        child.castShadow = true;
                        child.receiveShadow = true;
                        child.frustumCulled = false;
                        if(child.name == "Object029"){
                            child.renderOrder = 1;
                            this.planeForVideo = child;
                            this.planeForVideoPrevMaterial = child.material.map;
                            console.log(this.planeForVideoPrevMaterial);
                            this.planeForVideo.visible = true;
                            this.planeForVideo.material.receiveShadow = false;
                            this.planeForVideo.material.castShadow = false;
                        }                        
                        if (child.material.map) {
                            child.material.map.anisotropy = 16;
                            child.material.map.minFilter = this.THREE.LinearFilter;
                            //child.material.map.encoding = this.THREE.sRGBEncoding;
                            child.material.map.metalness = 0.1;
                            child.material.map.roughness = 0.2;
                            child.material.map.specular = 0.2;
                            child.material.map.sheen = 0x000000;
                        }
                        if(child.name == "Object023"){
                            child.material.color = new this.THREE.Color(0xffffff);
                        }
                        
                        //cealing
                        if(this.ceilingNames.includes(child.name)){
                            child.position.y += 450;
                            
                        }
                        //floor
                        if(this.floorNames.includes(child.name)){
                            child.position.y -= 450;
                            child.material = new this.THREE.MeshLambertMaterial(child.material);
                            child.material.transparent = false;
                            child.material.opacity = 1;
                        }
                        //walls
                        if(this.windowWalls.includes(child.name)){
                            child.rotation.z += Math.PI/4;
                            child.material.transparent = true;
                            child.material.opacity = 0;
                        }
                        if(this.wallsNames.includes(child.name)){
                            child.rotation.z -= Math.PI/2;
                            child.material.transparent = true;
                            child.material.opacity = 0;
                            if(child.name == this.videoWall){
                                //child.material[0] = new this.THREE.MeshLambertMaterial(child.material[0]);
                                child.material[0].side = this.THREE.DoubleSide;
                                this.videoPlaneMaterials = child.material;
                                this.videoPlane = child;
                                this.videoPlane.receiveShadow = false;
                                this.videoPlane.material = child.material[0];
                            }                        
                        }
                    }
                })
                this.scene.add(model);
                this.object = model;
        
            },
            // called while loading is progressing
            function ( xhr ) {
        
                console.log( ( xhr.loaded / xhr.total * 100 ) + '% loaded' );
        
            },
            // called when loading has errors
            function ( error ) {
        
                console.log( 'An error happened' + error );
        
            }
        );
    }

    rotateCentralFloorParts(child, angleX, angleY){
        let initialRotation = new this.THREE.Vector3(child.rotation.x, child.rotation.y, child.rotation.z);
        new this.TWEEN.Tween(initialRotation)
                .to(new this.THREE.Vector3(child.rotation.x+angleX, child.rotation.y+angleY, child.rotation.z), 3000)
                .onUpdate(()=>{
                    child.rotation.set(initialRotation.x, initialRotation.y, initialRotation.z);
                })
                .start();
    }

    assembleFloorAndCeilingStage(child, index, centralParts){
        if(child.name == "Object016" || child.name == "Object028"){
            centralParts.push(child);
        }
        if(child.name == "Object027"){
            console.log(child)
        }
        let initialPosition = new this.THREE.Vector3(child.position.x, child.position.y, child.position.z);
        new this.TWEEN.Tween(initialPosition)
                .delay(1000 + 250*index)
                .to(child.name != "Object027"? new this.THREE.Vector3(0,0,0) : new this.THREE.Vector3(0,84.7,0), 3000)
                .onUpdate(()=>{
                    child.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
                })
                .onComplete(()=>{
                    if(index == 6){
                        this.rotateCentralFloorParts(centralParts[0], 2*Math.PI, 0);
                        this.rotateCentralFloorParts(centralParts[1], 0, -2*Math.PI);
                    }
                })
                .start();
    }
    assembleWalls(child){
        let opacity = {value: 0};
        let initialRotation = new this.THREE.Vector3(child.rotation.x, child.rotation.y, child.rotation.z);
        let opacityTween = new this.TWEEN.Tween(opacity)
                    .to({value: 1})
                    .onUpdate(()=>{
                        child.material.opacity = opacity.value;
                    })
                    .onComplete(()=>{
                        child.material.transparent = false;
                    })
        new this.TWEEN.Tween(initialRotation)
                .onStart(()=>{
                    opacityTween.start();
                })
                .delay(4500)
                .to(new this.THREE.Vector3(0,0,0), 3000)
                .onUpdate(()=>{
                    child.rotation.z = initialRotation.z;
                })
                .start();
    }

    assembleStage(){
        let centralParts = [];
        this.floorNames.forEach((name, k)=>{
            this.assembleFloorAndCeilingStage(this.scene.getObjectByName(name, true),k,centralParts); 
        })
        this.ceilingNames.forEach((name, k)=>{
            this.assembleFloorAndCeilingStage(this.scene.getObjectByName(name, true),k,centralParts); 
        })
        this.object.traverse((child)=>{
            if(child.isMesh){
                //walls
                if(this.windowWalls.includes(child.name)){
                    this.assembleWalls(child);
                }
                if(this.wallsNames.includes(child.name)){
                    this.assembleWalls(child);
                }
            }
        })
    }
    dismantleFloorAndCeilingStage(child, index, value){
        let initialPosition = new this.THREE.Vector3(child.position.x, child.position.y, child.position.z);
        new this.TWEEN.Tween(initialPosition)
                .delay(250*index)
                .to(new this.THREE.Vector3(child.position.x, child.position.y+value, child.position.z), 3000)
                .onUpdate(()=>{
                    child.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
                })
                .start();
    }

    dismantleWalls(child, rotation, iconName){
        if(iconName == "ending"){
            iconName = "compas";
        }
        let videoWallPosition = new this.THREE.Vector3(0,0,0);
        let videoWallTween = new this.TWEEN.Tween(videoWallPosition)
                                        .to(new this.THREE.Vector3(-62,0,62))
                                        .onUpdate(()=>{
                                            child.position.set(videoWallPosition.x, videoWallPosition.y, videoWallPosition.z);
                                        })
                                        .onComplete(()=>{
                                            this.placeVideoOnPlane(iconName);
                                        })
        let opacity = {value: 1};
        let initialRotation = new this.THREE.Vector3(child.rotation.x, child.rotation.y, child.rotation.z);
        let opacityTween = new this.TWEEN.Tween(opacity)
                    .to({value: 0})
                    .onUpdate(()=>{
                        if(iconName !== "compas"){
                            if(child.name != this.videoWall){
                                child.material.opacity = opacity.value;
                            }
                        }else{
                            child.material.opacity = opacity.value;
                        }
                    })
                    .onStart(()=>{
                        if(iconName !== "compas"){
                            if(child.name != this.videoWall){
                                child.material.transparent = true;
                            }else{
                                child.material.transparent = false;
                            }
                        }else{
                            child.material.transparent = true;
                        }
                    })
        new this.TWEEN.Tween(initialRotation)
                .onStart(()=>{
                    if(iconName !== "compas"){
                        if(child.name != this.videoWall)
                            opacityTween.start();
                    }else{
                        opacityTween.start();
                    }
                })
                .to(new this.THREE.Vector3(0,0,0+rotation), 3000)
                .onUpdate(()=>{
                    child.rotation.z = initialRotation.z;
                })
                .onComplete(()=>{
                    if(iconName !== "compas" && child.name == this.videoWall){
                        videoWallTween.start();
                    }
                })
                .start();
    }

    dismantleStage(iconName){
        for(let i = this.floorNames.length-1; i > 1; i--){
            this.dismantleFloorAndCeilingStage(this.scene.getObjectByName(this.floorNames[i], true),i,-350);
        }
        if(iconName == "ending"){
            this.dismantleFloorAndCeilingStage(this.scene.getObjectByName(this.floorNames[1], true),1,-350);
            this.dismantleFloorAndCeilingStage(this.scene.getObjectByName(this.floorNames[0], true),0,-350);
        }
        this.ceilingNames.forEach((name, k)=>{
            this.dismantleFloorAndCeilingStage(this.scene.getObjectByName(name, true),k,350); 
        })
        this.windowWalls.forEach((name, k)=>{
            this.dismantleWalls(this.scene.getObjectByName(name, true), Math.PI/4, iconName); 
        })
        this.wallsNames.forEach((name, k)=>{
            if(name != this.videoWall){
                this.dismantleWalls(this.scene.getObjectByName(name, true), -Math.PI/4, iconName); 
            }else{
                this.dismantleWalls(this.scene.getObjectByName(name, true), -Math.PI/4, iconName); 
            }
        })
    }

    placeVideoOnPlane(iconName){
        let video;
        video = document.createElement("video");
        video.id = "icon-video";
        video.width = "300";
        video.height = "300";
        video.autoplay = "autoplay";
        video.load();
        video.play();
        video.volume = "1"
        const source = document.createElement("source");
        source.type = "video/mp4";
        if(document.getElementById("icon-video")){
            document.body.removeChild(document.getElementById("icon-video"));
        }
        video.appendChild(source);
        if(iconName === "glasshour"){
            source.src = "../../ASSETS/TEXTURES/Itau_History_v2.mp4";
        }
        if(iconName === "magnifying glass"){
            source.src = "../../ASSETS/TEXTURES/OurWay6.mp4";
        }
        if(iconName === "globe"){
            source.src = "../../ASSETS/TEXTURES/Itau-In_the_world-v3.mp4";
        }
        document.querySelector("body").appendChild(video);
        const texture = new this.THREE.VideoTexture( video );
        texture.format = this.THREE.RGBAFormat;
        console.log(this.planeForVideoPrevMaterial);
        //const material = new this.THREE.MeshBasicMaterial( {map: texture, side: this.THREE.DoubleSide, transparent: true} );
        //console.log(this.videoPlaneMaterials[1]);
        this.planeForVideo.position.set(this.videoPlane.position.x, this.videoPlane.position.y, this.videoPlane.position.z);
        this.planeForVideo.rotation.set(this.videoPlane.rotation.x, this.videoPlane.rotation.y, this.videoPlane.rotation.z);
        const material = this.planeForVideo.material;
        material.metalness = 0.9;
        material.shininess = 1;
        material.map = texture;
        material.map.flipY = true;
        //material.map.rotation = -1.57079633;
        material.transparent = true;
        material.side = this.THREE.DoubleSide;
        //material.map.encoding = this.THREE.sRGBEncoding;
        material.map.gammaOutput = true;
        material.map.gammaFactor = 2.2;
        material.map.anisotropy = 1;
        material.map.minFilter = this.THREE.NearestFilter;
        //this.videoPlane.material[0].visible = false;
        this.videoPlane.visible = true;
        this.planeForVideo.renderOrder = 10;
        this.planeForVideo.visible = true;
        this.planeForVideo.material = material;
        setTimeout(()=>{            
            this.attachVideoControls();
        }, 500)
    }

    attachVideoControls(){
        this.videoControlls = new UIVideoControlls(this.scene, this.THREE, this.videoPlane, new this.THREE.Vector3(0,-25,-30), {x: 80, y: 12});
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(-32,0,0.1), 7, "repeat-video", "../../ASSETS/TEXTURES/UIElements/RELOAD.png", ()=>{
            document.getElementById("icon-video").currentTime = 0.1;
        } );
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(-22,0,0.1), 7, "pause-video", "../../ASSETS/TEXTURES/UIElements/PAUSE.png", ()=>{
            let obj = this.videoControlls.object.getObjectByName("pause-video");
            if(document.getElementById("icon-video").paused){
                document.getElementById("icon-video").play();
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/PAUSE.png");
                obj.material.map = bgTexture;
            }
            else{
                document.getElementById("icon-video").pause();
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/PLAY.png");
                obj.material.map = bgTexture;
            }
        } );
        this.progressBar = new VideoProgressBar(this.videoControlls.object, this.THREE, new this.THREE.Vector3(1.5,0,0.1),{x: 25, y: 0.5}, document.getElementById("icon-video"))
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(32,0,0.1), 7, "mute-video", "../../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png", ()=>{
            let obj = this.videoControlls.object.getObjectByName("mute-video");
            if(document.getElementById("icon-video").volume == 1){
                document.getElementById("icon-video").volume = 0;
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/VOLUMNE_ON.png");
                obj.material.map = bgTexture;
            }else{
                document.getElementById("icon-video").volume = 1;
                const loader = new this.THREE.TextureLoader();
                const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png");
                obj.material.map = bgTexture;
            }
        } );
        new videoUIButton(this.videoControlls.object, this.THREE, new this.THREE.Vector3(22,0,0.1), 7, "close-video", "../../ASSETS/TEXTURES/UIElements/CLOSE.png", ()=>{
            document.getElementById("icon-video").currentTime = document.getElementById("icon-video").duration;
        } );
    }

    videoWallTween(){
        let initialPosition = new this.THREE.Vector3(this.videoPlane.position.x, this.videoPlane.position.y, this.videoPlane.position.z);
        new this.TWEEN.Tween(initialPosition)
                    .to(new this.THREE.Vector3(0,0,0))
                    .onUpdate(()=>{
                        this.videoPlane.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
                    })
                    .onStart(()=>{
                        this.scene.remove(this.videoControlls.object);
                        this.videoControlls = null;
                        this.videoPlane.visible = true;
                        this.planeForVideo.material.map = this.planeForVideoPrevMaterial;
                        console.log(this.planeForVideo);
                        this.planeForVideo.visible = true;
                        document.getElementById("icon-video").remove();
                    })
                    .onComplete(()=>{
                        this.mainStageManager.cameraIntroAnimation(new this.THREE.Vector3(0,0,127), 3000, false).start();
                    })
                    .start();
    }

    update(){   
        if(this.progressBar){
            this.progressBar.update();
        }
        if(this.videoPlane && this.planeForVideo){
            this.planeForVideo.position.set(this.videoPlane.position.x, this.videoPlane.position.y, this.videoPlane.position.z);
            this.planeForVideo.rotation.set(this.videoPlane.rotation.x, this.videoPlane.rotation.y, this.videoPlane.rotation.z);
            if(this.mainStageManager.currentState == "compas" || this.mainStageManager.currentState == "ending" || this.mainStageManager.currentState == "start"){
                this.planeForVideo.material.transparent = this.videoPlane.material.transparent;
                this.planeForVideo.material.opacity = this.videoPlane.material.opacity;
            }
        }
        if(document.getElementById("icon-video") && document.getElementById("icon-video").currentTime == document.getElementById("icon-video").duration){
            this.videoWallTween();
        }    
    }
}