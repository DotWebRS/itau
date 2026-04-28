import starrySkyShader from './starrySkyShader.js';
export class SkyBackground{
    constructor(scene, THREE){
        this.scene = scene;
        this.THREE = THREE;
        this.object = this.generateSkyBackground();
    }

    generateSkyBackground(){
        var skyDomeRadius = 1500.01;
        var sphereMaterial = new this.THREE.ShaderMaterial({
            uniforms: {
                skyRadius: { value: skyDomeRadius },
                env_c1: { value: new this.THREE.Color("#051b33") },//#13032e 510ac9
                env_c2: { value: new this.THREE.Color("#2272c9") },//551285 ffffff
                noiseOffset: { value: new this.THREE.Vector3(100.01, 100.01, 100.01) },
                starSize: { value: 0.01 },
                starDensity: { value: 0.2 },
                clusterStrength: { value: 0.2 },
                clusterSize: { value: 0.2 },
                time: { value: 0 }
            },
            vertexShader: starrySkyShader.vertexShader,
            fragmentShader: starrySkyShader.fragmentShader,
            side: this.THREE.DoubleSide,
        })
        var sphereGeometry = new this.THREE.SphereGeometry(skyDomeRadius, 20, 20);
        var skyDome = new this.THREE.Mesh(sphereGeometry, sphereMaterial);
        this.scene.add(skyDome);
        return skyDome
    }

    update(){
        this.object.rotation.x += 0.0001;
        this.object.rotation.y += 0.00008;        
    }
}