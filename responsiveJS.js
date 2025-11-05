let center = document.getElementById("center")
let aside = document.getElementById("aside")
let menu = document.getElementById("menu")
let nose = document.getElementById("nose")
let isMenuActive = false

function activateMenu(){
    if(isMenuActive == false){
        isMenuActive = true
        center.style.display = "none"
        aside.style.display = "none"
        document.body.style.backgroundColor = "Black"
        menu.style.display = "flex"
        
    } else {
        isMenuActive = false
        center.style.display = "block"
        aside.style.display = "flex"
        document.body.style.backgroundColor = "White"
        menu.style.display = "none"
    }
}