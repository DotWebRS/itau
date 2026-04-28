import { AmbientLight } from './sceneSubjects/ambientLight.js';
import { Icon } from './sceneSubjects/Icon.js';
import { VRButton } from '/jsm/webxr/VRButton.js';
import { Stage } from './sceneSubjects/stage.js';
import * as THREE from '/build/three.module.js';
import {OrbitControls} from '/jsm/controls/OrbitControls.js';
import {FBXLoader} from '/jsm/loaders/FBXLoader.js'
import {GLTFLoader} from '/jsm/loaders/GLTFLoader.js'
import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';
import { IntroScreen } from './sceneSubjects/introScreen.js';
import { HemisphereLight } from './sceneSubjects/hemisphereLight.js';
import { TransparentVideo } from './sceneSubjects/transparentVideo.js';
import { LeadershipVideos } from './sceneSubjects/leadershipVideos.js';
import { UIControlls } from './sceneSubjects/UIControlls.js';
import { Texts } from './sceneSubjects/texts.js';
import { DirectionLight } from './sceneSubjects/directionLight.js';
import { UIButton } from './sceneSubjects/UIButton.js';

export class MainSceneManager{
    constructor(canvas) {
        this.canvas = canvas;
        this.isPaused = false;
        this.isMuted = false;
        this.toBeUnmuted = [];
        this.toBePlayed = [];
        this.clock = new THREE.Clock();
        this.screenDimensions = {
            width: canvas.width,
            height: canvas.height
        }
        this.currentState = "start";
        this.contentPlayed = false;
        this.prevNumOfElems = -1;
        this.scene = this.buildScene();
        this.isAnimationInProgress = false;
        this.renderer = this.buildRenderer(this.screenDimensions);
        this.cameraGroup = new THREE.Group();
        this.camera = this.buildCamera(this.screenDimensions);
        this.controls = this.buildControls();
        this.inVR = false;
        this.renderer.setAnimationLoop( () => {
            this.update();
            if(!this.inVR){
                this.renderer.render( this.scene, this.camera );
            }else{
                this.renderer.render(this.scene, this.cameraGroup.children[0]);
            }
        
        } );
        this.startOutro = false;
        this.completitionProgress = 0;
        this.progressText;
        this.underscoreChar;
        this.visited = [];
        this.controlsVR = this.buildVRControls();
        this.stage;
        this.introScene;
        this.jessicaVideo;
        this.raycaster;
        this.mouse;
        this.iconsName;
        this.createRaycaster();
        this.sceneSubjects = this.createSceneSubjects(this.scene);
        this.areIconsReady = false;
    }

    buildScene(){
        const scene = new THREE.Scene();
        //const texture = new THREE.TextureLoader().load( "../ASSETS/TEXTURES/scene-background.jpg" );
        const sceneBackgroundVideo = document.getElementById("videoScene");
        sceneBackgroundVideo.play();
        const texture = new THREE.VideoTexture(sceneBackgroundVideo);
        scene.background = texture; //new THREE.Color("#000000");
        scene.environment = texture; 
        texture.encoding = THREE.sRGBEncoding;
        const axesHelper = new THREE.AxesHelper( 5000 );
        //scene.add( axesHelper );
        return scene;
    }

    updateAllMaterials(){
        if(this.scene.children.length != this.prevNumOfElems){
            this.prevNumOfElems = this.scene.children.length;
            this.scene.traverse((child) => {
                if(child.isMesh && !(child.material instanceof THREE.MeshBasicMaterial)){
                    child.material.envMapIntensity = 5
                }
            });
        }
    }

    buildRenderer({width, height}){
        const renderer = new THREE.WebGLRenderer({ canvas: canvas,  alpha: true, antialias: true, premultipliedAlpha: false, physicallyCorrectLights: true });
        renderer.setSize(width, height);
        /*renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;*/



        /*renderer.gammaOutput = true;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.425;*/
        
        
        /*renderer.toneMapping = THREE.CineonToneMapping
        renderer.toneMappingExposure = 2.3;*/
        
        
        
        
        /*renderer.gammaOutput = true;
        renderer.gammaFactor = 0.2
        renderer.outputEncoding = THREE.sRGBEncoding;*/
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.425;
        console.log(renderer);
        document.body.appendChild( VRButton.createButton( renderer ) );
        setTimeout(()=>{
            document.getElementById("VRButton").style.left = "20px";
            document.getElementsByName("button")[0].style.left = "20px";
        })
        renderer.xr.enabled = true;
        return renderer;
    }

    buildCamera({width, height}){
        const aspectRation = width/height;
        const fieldOfView = 75;
        const nearPlane = 0.1;
        const farPlane = 100000;
        const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRation, nearPlane, farPlane);
        camera.position.z = 270;
        camera.position.y = 2;
        let textGroup = new THREE.Group();
        textGroup.position.z = -6
        camera.add(textGroup);
        this.progressText = new Texts(textGroup, THREE, new THREE.Vector3(7.5,4,0), "../ASSETS/TEXTURES/UIElements/Potential unlocked_ 0_4.png", {x: 2.0, y: 0.15}, "progressText");
        new Texts(textGroup, THREE, new THREE.Vector3(0,4,0), "../ASSETS/TEXTURES/UIElements/ITAU STATION ONE.png", {x: 2.0, y: 0.25}, "title");
        new Texts(textGroup, THREE, new THREE.Vector3(-7.5,4,0), "../ASSETS/TEXTURES/UIElements/MISSION_ Onboarding_.png", {x: 2.0, y: 0.15}, "missionText");
        this.underscoreChar = new Texts(textGroup, THREE, new THREE.Vector3(-6.4,3.92,0), "../ASSETS/TEXTURES/UIElements/underscore.png", {x: 0.128, y: 0.05}, "underscoreChar");
        this.scene.add(camera);

        return camera;
    }

    buildControls(){
        const controls = new OrbitControls(this.camera, this.renderer.domElement.parentElement);

        return controls;
    }

    getIntersections( controller ) {
        
        const tempMatrix = new THREE.Matrix4();
        tempMatrix.identity().extractRotation( controller.matrixWorld );

        this.raycaster.ray.origin.setFromMatrixPosition( controller.matrixWorld );
        this.raycaster.ray.direction.set( 0, 0, - 1 ).applyMatrix4( tempMatrix );

        return this.raycaster.intersectObjects( this.scene.children, true );

    }

    buildVRControls(){
        const controller2 = this.renderer.xr.getController( 0 );
        controller2.addEventListener( 'selectstart', (event)=>{
        const intersects = this.getIntersections( event.target );
        let added = false;
        intersects.some(intersects=>{
            if(intersects.object.parent.name == "UIControlls"){
                if(intersects.object.name == "close"){
                    this.closeWindow();
                }
                if(intersects.object.name == "reload"){
                    this.reloadWindow();
                }
                if((intersects.object.name == "compas" || intersects.object.name == "glasshour" || intersects.object.name == "globe" || intersects.object.name == "magnifying glass") && !this.isAnimationInProgress){
                    if(this.currentState == "start"){
                        this.currentState = intersects.object.name;
                        this.isAnimationInProgress = true;
                        if(!this.visited.includes(intersects.object.name)){
                            if(this.currentState !== "compas"){
                                setTimeout(()=>{
                                    this.completitionProgress += 25;
                                    this.changeProgress();
                                    this.changeIcon(intersects.object.name);
                                    this.visited.push(this.currentState);     
                                }, 7000);                                
                            }else{
                                
                                this.contentPlayed = true;
                            }
                        }
                        this.jessicaVideo.video.currentTime = this.jessicaVideo.video.duration;
                        let callback = this.cameraZoomAnimation(new THREE.Vector3(0, 2, 75), intersects.object.name);
                        this.iconsFadeInOut(-Math.PI, 0, callback, 0);
                        if(!added && intersects.object.name === "compas"){
                            added = true;
                            setTimeout(()=>{
                                this.sceneSubjects.push(new LeadershipVideos(this.scene, THREE, TWEEN, this.camera, this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000, false)));
                            }, 3000)
                            
                        }
                    } 
                }
                if(intersects.object.name == "play"){
                    if(this.isPaused){
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/PLAY.png");
                        this.playExperience();
                    }else{
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/PAUSE.png")
                        this.pauseExperience();
                    }
                }
                if(intersects.object.name == "volume"){
                    if(this.isMuted){
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/VOLUMNE_ON.png");
                        this.unmuteExperience();
                    }else{
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png");
                        this.muteExperience();
                    }
                    
                }                
                return true;
            }
            if(intersects.object.parent.name == "VideoUIControlls"){
                intersects.object.userData.buttonFunction();
                if(this.currentState == "compas"){
                    this.sceneSubjects.forEach(subject =>{
                        if(subject instanceof LeadershipVideos){
                            subject.replaceAllVideos(intersects.object.parent.parent.userData);
                        }
                    });
                }
                return true;
            }
            if(this.iconsName.includes(intersects.object.parent.name) && !this.isAnimationInProgress){
                if(this.currentState == "start"){                    
                    this.sceneSubjects[0].object.visible = false;
                    this.currentState = intersects.object.parent.name;
                    if(!this.visited.includes(intersects.object.parent.name)){
                        if(this.currentState !== "compas"){
                            setTimeout(()=>{
                                this.completitionProgress += 25;
                                this.changeProgress();
                                this.changeIcon(intersects.object.name);
                                this.visited.push(this.currentState);     
                            }, 7000);                                
                        }else{
                            
                            this.contentPlayed = true;
                        }
                    }
                    this.jessicaVideo.video.currentTime = this.jessicaVideo.video.duration;
                    let callback = this.cameraZoomAnimation(new THREE.Vector3(0, 2, 75), intersects.object.parent.name);
                    this.iconsFadeInOut(-Math.PI, 0, callback, 0);
                    if(!added && intersects.object.parent.name === "compas"){
                        added = true;
                        setTimeout(()=>{
                            this.sceneSubjects.push(new LeadershipVideos(this.scene, THREE, TWEEN, this.camera, this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000, false)));
                        }, 3000)
                        
                    }
                } 
            }
            if(intersects.object.name == "ledarshipVideos"){
                if(this.contentPlayed){
                    this.contentPlayed = false;
                    this.completitionProgress += 25;
                    this.changeProgress();
                    this.changeIcon(intersects.object.name);
                    this.visited.push(this.currentState);
                }
                this.sceneSubjects.forEach(subject =>{
                    if(subject instanceof LeadershipVideos){
                        if(intersects.object.userData.id == "fernando"){
                            intersects.object.userData.tooglePlay();
                            intersects.object.userData.videoControlls.object.visible = true;
                            subject.replaceAllVideos(intersects.object.parent.userData);
                        }
                    }
                });
            }
        })
            //clickHandler(event);
        } );
        /*controller2.addEventListener( 'selectend', onSelectEnd );*/
        controller2.addEventListener( 'connected', ( event )=> {
            controller2.add( this.buildController( event.data ) );

        } );
        controller2.addEventListener( 'disconnected', function () {

            this.remove( this.children[ 0 ] );

        } );
        this.scene.add( controller2 );
        return controller2;
    }

    buildController( data ) {

        let geometry, material;

        switch ( data.targetRayMode ) {

            case 'tracked-pointer':

                geometry = new THREE.BufferGeometry();
                geometry.setAttribute( 'position', new THREE.Float32BufferAttribute( [ 0, 0, 0, 0, 0, - 1 ], 3 ) );
                geometry.setAttribute( 'color', new THREE.Float32BufferAttribute( [ 0.5, 0.5, 0.5, 0, 0, 0 ], 3 ) );

                material = new THREE.LineBasicMaterial( { vertexColors: true, blending: THREE.AdditiveBlending } );

                return new THREE.Line( geometry, material );

            case 'gaze':

                geometry = new THREE.RingGeometry( 0.02, 0.04, 32 ).translate( 0, 0, - 1 );
                material = new THREE.MeshBasicMaterial( { opacity: 0.5, transparent: true } );
                return new THREE.Mesh( geometry, material );

        }

    }

    createSceneSubjects(scene){
        this.stage = new Stage(scene, THREE, TWEEN, FBXLoader, new THREE.Vector3(0,-40,0), new THREE.Vector3(0, Math.PI*0.25, 0), new THREE.Vector3(1,1,1), '../ASSETS/OBJ/Platform.fbx', this);
        this.introScene = new IntroScreen(scene, THREE, TWEEN);
        this.arrowLeft = new UIButton(this.camera, THREE, new THREE.Vector3(-8.5,0,-6), 0.7, "arrowLeft", "../ASSETS/TEXTURES/UIElements/arrow left.png");
        this.arrowLeft.object.renderOrder = 50;
        this.arrowRight = new UIButton(this.camera, THREE, new THREE.Vector3(8.5,0,-6), 0.7, "arrowLeft", "../ASSETS/TEXTURES/UIElements/arrow right.png");
        this.arrowRight.object.renderOrder = 50;
        const sceneSubjects = [
            new UIControlls(scene, THREE, this.camera),
            this.arrowLeft,
            this.arrowRight,
            new AmbientLight(scene, THREE, 0xf0f0f0),//bd9bb9  9b9b9b
            new DirectionLight(this.camera, THREE, "#ffffff"),
            //new HemisphereLight(scene, THREE, "asd"),
            this.introScene,
            //new SkyBackground(scene, THREE),
            this.stage,
            new Icon(scene, THREE, TWEEN, GLTFLoader, new THREE.Vector3(-95,-10,40), new THREE.Vector3(Math.PI*1.1, 0+Math.PI, Math.PI*1), new THREE.Vector3(80,80,80), '../ASSETS/OBJ/hourglass.glb', 'glasshour'),
            new Icon(scene, THREE, TWEEN, GLTFLoader, new THREE.Vector3(-75,0,-57.5), new THREE.Vector3(-Math.PI*0.05,Math.PI*1+Math.PI, 0), new THREE.Vector3(100,100,100), '../ASSETS/OBJ/magnifying glass.glb', 'magnifying glass'),
            new Icon(scene, THREE, TWEEN, GLTFLoader, new THREE.Vector3(75,0,-57.5), new THREE.Vector3(-Math.PI*0.05,-Math.PI*0.75+Math.PI, 0), new THREE.Vector3(100,100,100), '../ASSETS/OBJ/compas.glb', 'compas'),
            new Icon(scene, THREE, TWEEN, GLTFLoader, new THREE.Vector3(95,0,40), new THREE.Vector3(Math.PI*0.5, Math.PI*0.8+Math.PI, Math.PI*0), new THREE.Vector3(80,80,80), '../ASSETS/OBJ/globe.glb', 'globe'),
        ];
        this.iconsName = ['magnifying glass', 'compas', 'glasshour', 'globe'];
        return sceneSubjects;
    }

    introAnimation(){
        let iconsReady = true;
        this.sceneSubjects.forEach(subject => {
            if(subject instanceof Icon ){
                iconsReady &&= subject.isReady;
            }
        });
        /*if(iconsReady){
            this.introScene.introAnimation(this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000));
        }
        this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000)*/
        this.introScene.introAnimation(this.cameraIntroAnimation(new THREE.Vector3(0,0,127), 3000, true));
        //this.introScene.introAnimation(this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000));
        return iconsReady;
    }

    cameraIntroAnimation(finalPosition, speed, isFirstTime){
        let isAssembleStarted = false;
        let initialPosition = new THREE.Vector3(this.camera.position.x,this.camera.position.y, this.camera.position.z);
        return new TWEEN.Tween(initialPosition)
                            .to(finalPosition, speed)
                            .onUpdate(()=>{
                                if(initialPosition.z < 270 && this.introScene.background.visible){
                                    this.introScene.background.visible = false;
                                    this.stage.assembleStage();
                                }
                                if(!isFirstTime && !isAssembleStarted){
                                    isAssembleStarted = true;
                                    this.stage.assembleStage();
                                }
                                this.camera.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
                            })
                            .onComplete(()=>{
                                this.iconsFadeInOut(Math.PI, 1, undefined, 7600);
                                if(isFirstTime){
                                    setTimeout(()=>{
                                        this.renderer.setPixelRatio(2);
                                        this.jessicaVideo = new TransparentVideo(this.scene, THREE, TWEEN, "Jessica", "../ASSETS/TEXTURES/Jesi_intro-396x760-Alpha_VP9.webm", new THREE.Vector3(0,4,-3), new THREE.Vector3(0,0,0), this.camera, true, true, "jessica", this.renderer.capabilities.getMaxAnisotropy())                              
                                        this.jessicaVideo.video.ImageSmoothingEnabled = true;
                                        this.jessicaVideo.object.material.polygonOffset = true;
                                        this.jessicaVideo.object.material.polygonOffsetFactor = -0.1;
                                        this.sceneSubjects.push(this.jessicaVideo);
                                    }, 7600);
                                }else{
                                    this.sceneSubjects[0].object.visible = true;
                                    setTimeout(()=>{
                                        this.currentState = "start";
                                    }, 9600)
                                }
                            });
    }

    iconsFadeInOut(rotationY, scaleFactor, callback, delay){
        this.sceneSubjects.forEach((subject, k) => {
            if(subject instanceof Icon ){
                subject.introAnimation(rotationY, scaleFactor, callback, delay, k-4);
            }
        });
    }

    createRaycaster(){
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
    }

    clickHandler(event){
        this.mouse.x = ( event.clientX / window.innerWidth ) * 2 - 1;
        this.mouse.y = - ( event.clientY / window.innerHeight ) * 2 + 1;
        this.raycaster.setFromCamera( this.mouse, this.camera );
        // calculate objects intersecting the picking ray
        const intersects = this.raycaster.intersectObjects( this.scene.children, true );
        let added = false;
        intersects.some(intersects=>{
            if(intersects.object.parent.name == "UIControlls"){
                if(intersects.object.name == "close"){
                    this.closeWindow();
                }
                if(intersects.object.name == "reload"){
                    this.reloadWindow();
                }
                
                if((intersects.object.name == "compas" || intersects.object.name == "glasshour" || intersects.object.name == "globe" || intersects.object.name == "magnifying glass") && !this.isAnimationInProgress){
                    if(this.currentState == "start"){                        
                        this.sceneSubjects[0].object.visible = false;
                        this.currentState = intersects.object.name;
                        this.isAnimationInProgress = true;
                        if(!this.visited.includes(intersects.object.name)){
                            if(this.currentState !== "compas"){
                                this.stage.object.renderOrder = 0;
                                this.stage.object.traverse((child)=>{
                                    if(child.isMesh){
                                        child.renderOrder = 1;
                                    }
                                });
                                console.log(this.stage.object);
                                setTimeout(()=>{
                                    this.completitionProgress += 25;
                                    this.changeProgress();
                                    this.changeIcon(intersects.object.name);
                                    this.visited.push(this.currentState);     
                                }, 7000);                                
                            }else{
                                this.stage.object.renderOrder = 30;
                                this.contentPlayed = true;
                            }
                        }
                        this.jessicaVideo.video.currentTime = this.jessicaVideo.video.duration;
                        let callback = this.cameraZoomAnimation(new THREE.Vector3(0, 2, 75), intersects.object.name);
                        this.iconsFadeInOut(-Math.PI, 0, callback, 0);
                        if(!added && intersects.object.name === "compas"){
                            added = true;
                            setTimeout(()=>{
                                this.sceneSubjects.push(new LeadershipVideos(this.scene, THREE, TWEEN, this.camera, this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000, false)), this.renderer.capabilities.getMaxAnisotropy());
                            }, 3000)
                            
                        }
                    } 
                }
                if(intersects.object.name == "play"){
                    if(this.isPaused){
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/PLAY.png");
                        this.playExperience();
                    }else{
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/PAUSE.png")
                        this.pauseExperience();
                    }
                }
                if(intersects.object.name == "volume"){
                    if(this.isMuted){
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/VOLUMNE_ON.png");
                        this.unmuteExperience();
                    }else{
                        this.changeButtonImage(intersects.object.userData, "../ASSETS/TEXTURES/UIElements/VOLUMNE_OFF.png");
                        this.muteExperience();
                    }
                    
                }                
                return true;
            }
            if(intersects.object.parent.name == "VideoUIControlls"){
                intersects.object.userData.buttonFunction();
                if(this.currentState == "compas"){
                    this.sceneSubjects.forEach(subject =>{
                        if(subject instanceof LeadershipVideos){
                            subject.replaceAllVideos(intersects.object.parent.parent.userData);
                        }
                    });
                }
                return true;
            }
            if(this.iconsName.includes(intersects.object.parent.name) && !this.isAnimationInProgress){
                if(this.currentState == "start"){                    
                    this.sceneSubjects[0].object.visible = false;
                    this.currentState = intersects.object.parent.name;
                    
                    if(!this.visited.includes(intersects.object.parent.name)){
                        if(this.currentState !== "compas"){
                            this.stage.object.renderOrder = 0;
                            this.stage.object.traverse((child)=>{
                                if(child.isMesh){
                                    child.renderOrder = 1
                                }
                            });
                            console.log(this.stage.object);
                            setTimeout(()=>{
                                this.completitionProgress += 25;
                                this.changeProgress();
                                this.changeIcon(intersects.object.name);
                                this.visited.push(this.currentState);     
                            }, 7000);                                
                        }else{
                            this.stage.object.renderOrder = 30;
                            this.contentPlayed = true;
                        }
                    }
                    this.jessicaVideo.video.currentTime = this.jessicaVideo.video.duration;
                    let callback = this.cameraZoomAnimation(new THREE.Vector3(0, 2, 75), intersects.object.parent.name);
                    this.iconsFadeInOut(-Math.PI, 0, callback, 0);
                    if(!added && intersects.object.parent.name === "compas"){
                        added = true;
                        setTimeout(()=>{
                            this.sceneSubjects.push(new LeadershipVideos(this.scene, THREE, TWEEN, this.camera, this.cameraIntroAnimation(new THREE.Vector3(0,0,129), 3000, false)));
                        }, 3000)
                        
                    }
                } 
            }
            if(intersects.object.name == "ledarshipVideos"){
                if(this.contentPlayed){
                    this.contentPlayed = false;
                    this.completitionProgress += 25;
                    this.changeProgress();
                    this.changeIcon(intersects.object.name);
                    this.visited.push(this.currentState);
                }
                this.sceneSubjects.forEach(subject =>{
                    if(subject instanceof LeadershipVideos){
                        if(intersects.object.userData.id == "fernando" && intersects.object.userData.video.currentTime < 0.5){
                            intersects.object.userData.tooglePlay();
                            intersects.object.userData.videoControlls.object.visible = true;
                            subject.replaceAllVideos(intersects.object.parent.userData);
                        }
                    }
                });
            }
        })
    }
    reloadWindow(){
        this.pauseExperience();
        this.showPopup(document.getElementById("reload-popup"));
    }
    closeWindow(){
        this.pauseExperience();
        this.showPopup(document.getElementById("close-popup"));
    }
    pauseExperience(){
        this.isPaused = true;
        Array.prototype.slice.call(document.getElementsByTagName("video")).forEach(video=>{
            if(!video.paused){
                this.toBePlayed.push(video);
            }
            video.pause();
        })
    }
    playExperience(){
        this.isPaused = false;
        this.toBePlayed.forEach(video=>{
            video.play();
        })
        this.toBePlayed = [];
    }
    muteExperience(){
        this.isMuted = true;
        Array.prototype.slice.call(document.getElementsByTagName("video")).forEach(video=>{
            if(!video.muted){
                this.toBeUnmuted.push(video);
            }
            video.muted = true;
        })
    }
    unmuteExperience(){
        this.isMuted = false;
        this.toBeUnmuted.forEach(video=>{
            video.muted = false;
        })
        this.toBeUnmuted = [];
    }
    showPopup(elem){
        elem.style.position = "absolute";
    }
    changeButtonImage(button, imgPath){
        button.buttonImagePath = imgPath;
        const loader = new THREE.TextureLoader();
        const bgTexture = loader.load(button.buttonImagePath);
        button.object.material.map = bgTexture;
    }
    changeIcon(iconName){
        let controlls = this.sceneSubjects[0];
        if(iconName == "glasshour"){
            controlls.object.traverse(object=>{
                if(object.name == iconName){
                    const loader = new THREE.TextureLoader();
                    const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/GLASSHOUR_DONE.png");
                    object.material.map = bgTexture;
                }
            })
        }
        if(iconName == "globe"){
            controlls.object.traverse(object=>{
                if(object.name == iconName){
                    const loader = new THREE.TextureLoader();
                    const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/WORLD_DONE.png");
                    object.material.map = bgTexture;
                }
            })
        }
        if(iconName == "compas"){
            controlls.object.traverse(object=>{
                if(object.name == iconName){
                    const loader = new THREE.TextureLoader();
                    const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/COMPAS_DONE.png");
                    object.material.map = bgTexture;
                }
            })
        }
        if(iconName == "magnifying glass"){
            controlls.object.traverse(object=>{
                if(object.name == iconName){
                    const loader = new THREE.TextureLoader();
                    const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/LUPA_DONE.png");
                    object.material.map = bgTexture;
                }
            })
        }
    }
    changeProgress(){
        let progressBar = this.sceneSubjects[0].object.children[this.sceneSubjects[0].object.children.length-1];
        let path = "../../ASSETS/TEXTURES/UIElements/" + this.completitionProgress + "percent.png";
        const loader = new THREE.TextureLoader();
        const bgTexture = loader.load(path);
        progressBar.material.map = bgTexture;
        let pathText = "../../ASSETS/TEXTURES/UIElements/Potential unlocked_ " + this.completitionProgress/25 + "_4.png";
        const loaderText = new THREE.TextureLoader();
        const bgTextureText = loaderText.load(pathText);
        this.progressText.object.material.map = bgTextureText;
        let progressPie = this.sceneSubjects[0].object.children[this.sceneSubjects[0].object.children.length-2].userData;
        progressPie.changeGeometry(6.3*this.completitionProgress/100);
    }
    cameraZoomAnimation(finalPosition, iconName){
        let initialSetup = new THREE.Vector3(this.camera.position.x, this.camera.position.y, this.camera.position.z);
        return new TWEEN.Tween(initialSetup)
                .onStart(()=>{
                    this.stage.dismantleStage(iconName);
                })
                .to(finalPosition)
                .onUpdate(()=>{
                    this.camera.position.set(initialSetup.x, initialSetup.y, initialSetup.z);
                })
                .onComplete(()=>{
                    setTimeout(()=>{
                        this.isAnimationInProgress = false;
                    }, 5000)
                });
    }
    
    makeUIStatic(){
        this.sceneSubjects.forEach(subject=>{
            this.inVR = true;
            if(subject instanceof UIControlls){
                this.scene.add(subject.object);
                this.camera.remove(subject.object);
                subject.object.position.set(0,-3,123);
                subject.object.rotation.set(0,0,0);
                this.cameraGroup.add(this.camera);
                this.scene.add(this.cameraGroup);
                this.cameraGroup.position.set(this.camera.position.x, this.camera.position.y, this.camera.position.z);
                this.cameraGroup.rotation.set(this.camera.rotation.x, this.camera.rotation.y, this.camera.rotation.z);
                this.camera.position.set(0,0,0);
                this.camera.rotation.set(0,0,0);
                this.camera.lookAt(0,0,0);
                this.cameraGroup.children[0].updateProjectionMatrix();
                this.jessicaVideo.camera = this.cameraGroup;
                this.renderer.render(this.scene, this.cameraGroup.children[0]);
            }
        })
    }
    updateArrows(x){
        if(this.arrowLeft && this.arrowRight){
            this.arrowLeft.object.position.x += Math.sin(x*5)/900;
            this.arrowRight.object.position.x -= Math.sin(x*5)/900;
        }
    }
    update(){
        this.updateAllMaterials();
        if(!this.isPaused){
            if(this.completitionProgress == 100 && this.currentState=="start"){
                this.currentState = "ending";
                this.iconsFadeInOut(-Math.PI, 0, undefined, 0)
                this.stage.dismantleStage("ending");
                setTimeout(()=>{
                    this.startOutro = true;
                }, 3500)
            }
            TWEEN.update();
            const elapsedTime = this.clock.getElapsedTime();
            this.updateArrows(elapsedTime);
            this.sceneSubjects.forEach(sceneSubject => {
                sceneSubject.update();
            });
            /*if(!this.areIconsReady){
                this.areIconsReady = this.introAnimation();
            }*/
            if(!this.inVR){
                this.controls.update();
                this.renderer.render(this.scene, this.camera);
            }else{
                this.renderer.render(this.scene, this.cameraGroup.children[0]);
            }
            if(this.underscoreChar){
                this.underscoreChar.object.material.opacity = Math.sin(elapsedTime*8);
            }
        }
    }

    onWindowResize(){
        const {width, height} = canvas;

        this.screenDimensions.width = width;
        this.screenDimensions.height = height;

        this.camera.aspect = width/height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        if(!this.inVR)
            this.renderer.render(this.scene, this.camera);
        else{
            this.renderer.render(this.scene, this.cameraGroup.children[0]);
        }
    }
}