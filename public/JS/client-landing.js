let buttonPassword = document.getElementById("password-button");
let input = document.getElementById("password")
input.addEventListener("keydown", (event)=>{
    if(event.key === "Enter"){
        checkPass();
    }
})
buttonPassword.addEventListener("click", ()=>{
    checkPass();
}) 
function checkPass(){
    document.getElementById("error").style.display = "none"
    if(input.value === "TEAMITAU"){
        document.getElementById("password-form").style.display = "none";
        document.getElementById("landing-screen").style.display = "block";
    }else{
        document.getElementById("error").style.display = "block";
        /*setTimeout(()=>{
            document.getElementById("error").style.display = "none";
        }, 3000)*/
    }
}

function tooglePasswordVisibility(){
    if(input.type == "password"){
        input.type = "text";
    }else{
        input.type = "password";
    }
}

document.getElementById("show-hide").children[0].addEventListener("click", ()=>{
    tooglePasswordVisibility();
})

let buttonStart = document.getElementById("start");
buttonStart.addEventListener("click", ()=>{
    showInstructions();
})

function showInstructions(){
    buttonStart.parentElement.style.display = "none";
    if(window.innerWidth < 769){
        if(!window.screen.orientation.type.includes("portrait")){   
            document.getElementById("mobile-instructions").style.display = "block"
            document.getElementById("desktop-instructions").style.display = "none";
            setTimeout(()=>{
                window.location = "./presentation.html";
            }, 14800)
        }else{
            document.getElementById("landscape-screen").style.display = "block";
            document.getElementById("landscape-screen").style.display = "block";
            window.addEventListener("orientationchange", function () {
                if(!window.screen.orientation.type.includes("portrait")){
                    window.screen.orientation.lock('landscape');
                    document.getElementById("landscape-screen").style.display = "block";
                    document.getElementById("landscape-screen").style.display = "none";
                    document.getElementById("mobile-instructions").style.display = "block"
                    document.getElementById("desktop-instructions").style.display = "none";
                    setTimeout(()=>{
                        window.location = "./presentation.html";
                    }, 14800)
                }
            });
        }
    }else{
        document.getElementById("mobile-instructions").style.display = "none";
        document.getElementById("desktop-instructions").style.display = "block";
        setTimeout(()=>{
            window.location = "./presentation.html";
        }, 14800)
    }
    
}

function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }
function iOS() {
    return [
      'iPad Simulator',
      'iPhone Simulator',
      'iPod Simulator',
      'iPad',
      'iPhone',
      'iPod',
      'IPhone Simulator'
    ].includes(navigator.userAgentData.platform)
    // iPad on iOS 13 detection
    || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
}