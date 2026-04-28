
export class Icon{
    constructor(scene, THREE, TWEEN, GLTFLoader, position, rotation, scale, path, name){
        this.scene = scene;
        this.THREE = THREE;
        this.TWEEN = TWEEN;
        this.clock = new this.THREE.Clock()
        this.position = position;
        this.rotation = rotation;
        this.opacity = 0;
        this.scale = scale;
        this.name = name;
        this.isReady = false;
        this.object;
        this.generateIcon(GLTFLoader, position, rotation, path)
    }

    generateIcon(GLTFLoader, position, rotation, path){
        const loader = new GLTFLoader();
        loader.load(
            // resource URL
            path,
            // called when the resource is loaded
            ( model ) => {
                model.scene.scale.set(0, 0, 0)
                model.scene.position.set(position.x, position.y, position.z);
                model.scene.rotation.set(rotation.x, rotation.y, rotation.z);
                model.scene.name = this.name;
                model.scene.userData = this;
                model.scene.traverse(child=>{
                    if(child.isMesh){
                        child.receiveShadow = true;
                        child.castShadow = true;
                        //child.material = new this.THREE.MeshBasicMaterial(child.material);
                        child.material.transparent = true;
                        child.material.opacity = 0;
                        child.material.metalness = 0.65;
                        child.material.roughness = 0.9;
                        child.fructumCulled = false;
                        if(child.material.name == "Glass"){
                            child.material.blending = this.THREE.AdditiveBlending;
                            child.material.metalness = 0.99;
                            child.material.polygonOffset = true;
                            child.material.polygonOffsetFactor = -0.1;
                        }
                        if(child.material.name == "Naranja 6"){
                            child.material.color = new this.THREE.Color(0xa24202);
                            child.material.metalness = 0.4;
                        }
                        if(child.material.map){
                            child.material.map.anisotropy = 16;
                            child.material.map.minFilter = this.THREE.LinearFilter;
                            //child.material.map.encoding = this.THREE.sRGBEncoding;
                            child.material.map.metalness = 0.1;
                            child.material.map.roughness = 0.2;
                            child.material.map.specular = 0.2;
                            child.material.map.sheen = 0x000000;
                        }
                    }
                })
                this.scene.add(model.scene);
                this.object = model.scene;
                this.isReady = true;
        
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

    introAnimation(rotationY, opacity, callback, delay, index){
        let initialSetup = new this.THREE.Vector2(this.object.rotation.y, this.opacity);
        new this.TWEEN.Tween(initialSetup)
                .to(new this.THREE.Vector3(this.object.rotation.y + rotationY, opacity))
                .delay(delay + 300*index)
                .onStart(()=>{
                   this.object.scale.set(100,100,100);
                   this.object.traverse(child=>{
                       if(child.isMesh){
                           if(child.material.name != "Glass" || opacity == 0){
                               child.material.transparent = true;
                           }
                       }
                   })
                })
                .onUpdate(()=>{
                    this.object.rotation.y = initialSetup.x;
                    this.object.traverse(child=>{
                        if(child.isMesh){
                            if(child.material.name == "Glass"){
                                child.material.opacity = initialSetup.y;// * 0.2;
                                child.renderOrder = 1;
                                child.material.depthWrite = false;
                                child.fructumCulled = false;
                            }else{
                                child.material.opacity = initialSetup.y;
                                child.renderOrder = 50;
                                child.fructumCulled = false;
                            }
                        }
                    })
                })
                .onComplete(()=>{
                    if(callback && index==3){
                        callback.start();
                    }
                    this.object.traverse(child=>{
                        if(child.isMesh){
                            if(child.material.name != "Glass" && opacity == 1){
                                child.material.transparent = false;
                            }else{
                                child.material.transparent = true;
                            }
                        }
                    })
                    if(opacity == 0){
                        this.object.scale.set(0,0,0);
                    }
                    this.opacity = initialSetup.y;
                })
                .start();
    }

    update(){        
        let t = this.clock.getElapsedTime();
        if(this.isReady){
            this.object.position.y += Math.sin(8*t) * Math.random()/10; 
            this.object.rotation.x += Math.sin(4*t) * Math.random()/100;
            this.object.rotation.z += Math.sin(3*t) * Math.random()/100;
        }
    }
}