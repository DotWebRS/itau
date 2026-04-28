import { Cube } from './sceneSubjects/cube.js';
import * as THREE from '/build/three.module.js';
import {OrbitControls} from '/jsm/controls/OrbitControls.js';

export class SceneManager{
    constructor(canvas) {
        this.canvas = canvas;
        this.clock = new THREE.Clock();
        this.screenDimensions = {
            width: canvas.width,
            height: canvas.height
        }
        this.scene = this.buildScene();
        this.renderer = this.buildRenderer(this.screenDimensions);
        this.camera = this.buildCamera(this.screenDimensions);
        this.controls = this.buildControls();
        this.sceneSubjects = this.createSceneSubjects(this.scene);
    }

    buildScene(){
        const scene = new THREE.Scene();
        const video = document.getElementById( 'video' );
        const texture = new THREE.VideoTexture( video );    
        scene.background = texture;
        return scene;
    }

    buildRenderer({width, height}){
        const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("intro-canvas"), antialias: true, alpha: true });
        renderer.setSize(width, height);
        //renderer.gammaOutput = true;
        return renderer;
    }

    buildCamera({width, height}){
        const aspectRation = width/height;
        const fieldOfView = 75;
        const nearPlane = 0.1;
        const farPlane = 100;
        const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRation, nearPlane, farPlane);
        camera.position.z = 5;

        return camera;
    }

    buildControls(){
        const controls = new OrbitControls(this.camera, this.renderer.domElement);

        return controls;
    }

    createSceneSubjects(scene){
        const sceneSubjects = [
            //new Cube(scene, THREE),
        ];
        return sceneSubjects;
    }
    update(){
        if(this.screenDimensions.width < this.screenDimensions.height && this.camera.zoom == 1){
            this.camera.zoom = 0.8;
            this.camera.updateProjectionMatrix();
        }
        const elapsedTime = this.clock.getElapsedTime();
        this.sceneSubjects.forEach(sceneSubject => {
            sceneSubject.update();
        });
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
    changeSceneBackground(){
        const video = document.getElementById( 'video' );
        video.src = "../ASSETS/TEXTURES/CLOSING_VP9.webm";
        video.play();
        const texture = new THREE.VideoTexture( video );    
        this.scene.background = texture;        
    }
    onWindowResize(){
        const {width, height} = canvas;

        this.screenDimensions.width = width;
        this.screenDimensions.height = height;

        this.camera.aspect = width/height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.render(this.scene, this.camera);
    }
}