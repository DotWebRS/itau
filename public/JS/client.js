import {MainSceneManager} from './MainSceneManager.js';
import { SceneManager } from './SceneManager.js';
if(window.innerWidth < 600){
    
    window.screen.orientation.lock('landscape');
}
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }
const canvas = document.getElementById("canvas");
const introCanvas = document.getElementById("intro-canvas");
const video = document.getElementById("video");
const mainSceneManager = new MainSceneManager(canvas);
const sceneManager = new SceneManager(introCanvas);

let transitionStarted = false;

bindEventListeners();
render();
renderMain();

function bindEventListeners(){
    window.onresize = resizeCanvas;
    document.addEventListener("click", (event)=>{
        if(event.target.id == "VRButton" && event.target.innerHTML == "EXIT VR"){
            mainSceneManager.makeUIStatic();
        }else if(event.target.id == "close"){
            window.open(window.location.origin, '_self');
        }else if(event.target.id == "dont-close"){
            mainSceneManager.playExperience();
            document.getElementById("close-popup").style.position = "";
        }else if(event.target.id == "reload"){
            location.reload(true);
        }else if(event.target.id == "dont-reload"){
            mainSceneManager.playExperience();
            document.getElementById("reload-popup").style.position = "";
        }else{
            mainSceneManager.clickHandler(event)
        }
    });
        
    document.getElementById("dont-close", ()=>{
        mainSceneManager.playExperience();
    })
	resizeCanvas();	
}

function transition(){
    transitionStarted = true;
    introCanvas.className = "fadeOut";
    video.className = "fadeOut";
}

function resizeCanvas(){
    canvas.style.width = '100%';
	canvas.style.height= '100%';
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    introCanvas.style.width = '100%';
	introCanvas.style.height= '100%';
    
    introCanvas.width = introCanvas.offsetWidth;
    introCanvas.height = introCanvas.offsetHeight;

    mainSceneManager.onWindowResize();
    sceneManager.onWindowResize();
}

function render(){
    requestAnimationFrame(render);
    sceneManager.update();
}

function renderMain(){
    requestAnimationFrame(renderMain);
    if(video.currentTime > 9.5 && !transitionStarted){
        transitionStarted = true;
        transition();
        mainSceneManager.introAnimation();
    }
    if(mainSceneManager.startOutro){
        mainSceneManager.startOutro = false;
        sceneManager.changeSceneBackground();
        canvas.className="fadeOut";
        introCanvas.className = "fadeIn";
        video.className = "fadeIn";
    }
    mainSceneManager.update();
}