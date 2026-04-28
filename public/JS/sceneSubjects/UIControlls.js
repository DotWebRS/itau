import { PieProgress } from "./pieProgress.js";
import { UIButton } from "./UIButton.js";

export class UIControlls{
    constructor(scene, THREE, camera){
        this.scene = scene;
        this.THREE = THREE;
        this.camera = camera;
        this.object = this.generateUIControlls();
    }
    generateUIControlls(){
        const group = new this.THREE.Group();
        group.name = "UIControlls";
        group.renderOrder = 1;
        group.position.set(0,-3,-6);
        const geometry = new this.THREE.PlaneGeometry(8,1.2);
        const loader = new this.THREE.TextureLoader();
        const bgTexture = loader.load("../../ASSETS/TEXTURES/UIElements/BACKGROUND_ELEMENTS.png");
        const material = new this.THREE.MeshBasicMaterial( {transparent: true, side: this.THREE.DoubleSide, map: bgTexture, opacity: 0.8} );
        const plane = new this.THREE.Mesh( geometry, material );
        plane.position.z=-0.01;
        group.add(plane);
        new UIButton(group, this.THREE, new this.THREE.Vector3(-3.4,-0.2,0), 0.55, "close", "../../ASSETS/TEXTURES/UIElements/CLOSE.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(-2.5,-0.1,0), 0.55, "reload", "../../ASSETS/TEXTURES/UIElements/RELOAD.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(2.5,-0.1,0), 0.55, "play", "../../ASSETS/TEXTURES/UIElements/PLAY.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(3.4,-0.2,0), 0.55, "volume", "../../ASSETS/TEXTURES/UIElements/VOLUMNE_ON.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(-1.4,-0.03,0), 0.27, "glasshour", "../../ASSETS/TEXTURES/UIElements/GLASSHOUR.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(-0.9,-0.03,0), 0.27, "globe", "../../ASSETS/TEXTURES/UIElements/WORLD.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(0.9,-0.03,0), 0.27, "compas", "../../ASSETS/TEXTURES/UIElements/COMPAS.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(1.4,-0.03,0), 0.27, "magnifying glass", "../../ASSETS/TEXTURES/UIElements/LUPA.png");
        new UIButton(group, this.THREE, new this.THREE.Vector3(0,-0.03,0), 1.5, "progressBarBG", "../../ASSETS/TEXTURES/UIElements/ProgressBarBG.png");
        new PieProgress(group, this.THREE, new this.THREE.Vector3(-0.01,0.07,0.075), 0.52, 0);
        new UIButton(group, this.THREE, new this.THREE.Vector3(-0.01,0.1,0.15), 0.9, "progressBar", "../../ASSETS/TEXTURES/UIElements/0percent.png");
        this.camera.add(group);
        return group;
    }

    update(){     
    }
}