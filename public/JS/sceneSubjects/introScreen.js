
export class IntroScreen{
    constructor(scene, THREE, TWEEN){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.logo = this.generateLogo();
        this.background;
        this.object = this.generateIntroScreen();
    }

    generateIntroScreen(){
        const group = new this.THREE.Group();
        group.add(this.logo);
        const geometry = new this.THREE.PlaneGeometry(5000,5000);
        const material = new this.THREE.MeshBasicMaterial( {color: 0xf17900, transparent: true, side: this.THREE.DoubleSide} );
        const plane = new this.THREE.Mesh( geometry, material );
        plane.name = "Background";
        group.add(plane);
        this.background = plane;
        this.scene.add(group);
        group.position.z = 250;
        group.visible = false;
        return group;

    }

    generateLogo(){
        const geometry = new this.THREE.PlaneGeometry(80,80);
        const material = new this.THREE.MeshBasicMaterial( {map: this.THREE.ImageUtils.loadTexture('../../ASSETS/TEXTURES/logo.png'), transparent: true, side: this.THREE.DoubleSide} );
        material.map.needsUpdate = true;
        const logo = new this.THREE.Mesh( geometry, material );
        logo.position.z = 20;
        logo.rotation.y = -Math.PI/6;
        logo.name = "logo";
        return logo;
    }

    introAnimation(cameraTween){
        let initialRotation = new this.THREE.Vector3(0,-Math.PI/6,0);
        new this.TWEEN.Tween(initialRotation)
                .delay(10)
                .to(new this.THREE.Vector3(0,0,0))
                .onUpdate(()=>{
                    this.logo.rotation.set(initialRotation.x, initialRotation.y, initialRotation.z);
                })
                .onComplete(()=>{
                    cameraTween.start();
                })
                .start();
    }

    update(){        
    }
}