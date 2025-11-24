
let landingPage = document.querySelector(".landing-page");
let arrayImg = ["coding1", "coding4", "coding6", "coding 5"]
let changeBackgroundsOptions = true;

// get from local storage;


if (localStorage.getItem("colors-options")) {
    
    document.documentElement.style.setProperty(`--main-color`, localStorage.getItem("colors-options"))
    
    let lis = document.querySelectorAll(".setting-box ul li")
        
        lis.forEach((li) => {
    li.classList.remove("active");

    if (li.dataset.color === localStorage.getItem("colors-options")) {
        li.classList.add("active")
    }
    
});
}


if (localStorage.getItem("bullets-options")) {
    
    if (localStorage.getItem("bullets-options") === "block") {

            document.querySelector(".bullets-boxes ul ").style.display = "block"
            document.querySelector(".bullets-options .yes ").classList.add("active")
    }
    else {
        document.querySelector(".bullets-boxes ul ").style.display = "none"
        document.querySelector(".bullets-options .no ").classList.add("active")
        document.querySelector(".bullets-options .yes ").classList.remove("active")
        
        

    }
}

if (localStorage.getItem("backgroundChanges")) {
    document.querySelectorAll(".setting-box .backgrounds button").forEach(function (btn) {
        btn.classList.remove("active")
    })

    if ( localStorage.getItem("backgroundChanges")==="true") {

        changeBackgroundsOptions = true
        // console.log(changeBackgroundsOptions)
        changeBackgrounds()
        // console.log("iiiiiiiiiii")
        
    document.querySelector(".setting-box .backgrounds .yes").classList.add("active")
    }
    else {
        changeBackgroundsOptions = false;
        console.log(changeBackgroundsOptions)
        // clearInterval(backgroundInterval)
        changeBackgrounds()
            document.querySelector(".setting-box .backgrounds .no").classList.add("active")
    }
    
}

changeBackgrounds()
  
function changeBackgrounds () {
    
    if (changeBackgroundsOptions) {
        backgroundInterval = setInterval(function () {
            getRandomImg = Math.floor(arrayImg.length * Math.random());
            landingPage.style.backgroundImage = `url(Images/` + arrayImg[getRandomImg] + `.jpg)`
        }, 1000);
    }

}

let changeBackgroundBtns=document.querySelectorAll(".setting-box .backgrounds button")

changeBackgroundBtns.forEach((btn) => {
    
    
    btn.addEventListener("click", function (e) {
        
        changeBackgroundBtns.forEach(function (btns) {    
            btns.classList.remove("active")
        })
        e.target.classList.add("active")
    
        if (e.target.dataset.background === "yes") {
            
                changeBackgroundsOptions = true;
            changeBackgrounds()
            // console.log("helo")
        }
        else {
            // console.log("noo")
            changeBackgroundsOptions = false;
            clearInterval(backgroundInterval);
             changeBackgrounds();
            
        }
        // save changes 
            localStorage.setItem("backgroundChanges",changeBackgroundsOptions)
    })

})



let settingIcon=document.querySelector(".setting-box .icon" )

settingIcon.addEventListener("click", function () {
    
    document.querySelector(".setting-box").classList.toggle("open")
    settingIcon.classList.toggle("fa-spin")

})

// colors options

let lis = document.querySelectorAll(".setting-box ul li");


lis.forEach((li) => {
    

        li.addEventListener("click", function (e) {
            document.querySelector(".setting-box ul li.active").classList.remove("active");
            e.target.classList.add("active")
            document.documentElement.style.setProperty(`--main-color`, e.target.dataset.color);
            window.localStorage.setItem("colors-options",e.target.dataset.color)

        })
    
});


// start skills

skillsSection=document.querySelector(".skills")
aboutSection=document.querySelector(".about")
let fixedHeader=document.querySelector(".fixed-header ")
let fixedHeaderLinks=document.querySelectorAll(".fixed-header a")

goToSomeWhere(fixedHeaderLinks)
window.onscroll = function () {
    
    if (window.scrollY >= skillsSection.offsetTop -100) {
        
        console.log("madhi")
        document.querySelectorAll(".skills .skills-box .box .skill-pro span").forEach(function (span) {
            span.style.width = span.dataset.width;
        })
            
    
    }
    else {
        
        document.querySelectorAll(".skills .skills-box .box .skill-pro span").forEach(function (span) {
            span.style.width = 0;
            console.log("abdellatif")

        })
    }
    

        if (window.scrollY >= aboutSection.offsetTop - 100) {


            fixedHeader.style.display = "block"
        

        }
        else {
            fixedHeader.style.display = "none"
        }

    }




fixedButton = document.querySelector(".fixed-button ");

fixedButton.addEventListener("click", function () {
    
        fixedHeader.classList.toggle("none")

})

// start img gallery

let imgs = document.querySelectorAll(".gallery img")

imgs.forEach(function (img) {
    
    img.addEventListener("click", function (e) {
        
        // e.target.style.display="none"

        let overlay = document.createElement("div");
        overlay.className = "overlay-pop";
        document.body.appendChild(overlay)
        

        let boxImg = document.createElement("div");
        boxImg.className = "box-img";
        // document.body.appendChild(boxImg)

        if (img.alt !== null) {

            let text = document.createElement("h3");
            console.log(img.alt)
            // text.appendChild(document.createTextNode(img.alt)
            text.innerHTML = img.alt;
            boxImg.appendChild(text)
        }

        let span = document.createElement("span")
        span.innerHTML = "X"
        boxImg.append(span)
        let imgPop = document.createElement("img");
        // imgPop.className = "img-pop";
        imgPop.src = img.src;
        boxImg.appendChild(imgPop)

        document.body.appendChild(boxImg)
        



    })
})

document.addEventListener("click", function (e) {



    if (e.target === document.querySelector(".box-img span"))
    {
        // console.log("madhifa")
        e.target.parentElement.remove();
        document.querySelector(".overlay-pop").remove()
    }

    if (document.querySelector(".landing-page .links").classList.contains("open")) {

        
        
document.querySelector(".landing-page .header .open").addEventListener("click", function (e) {
    e.stopPropagation()
})

// start bullets 

        if (e.target !== document.querySelector(".landing-page .header .open") && e.target !== document.querySelector(".landing-page .header .spans")) {
            e.stopPropagation()
            document.querySelector(".landing-page .header .open").classList.remove("open")

            
        }
    }



})


let bullets = document.querySelectorAll(".bullets-boxes ul li");
let links =document.querySelectorAll(".landing-page ul li a")
let linksLi =document.querySelectorAll(".landing-page ul li ")

function goToSomeWhere(Go) {

    
    Go.forEach(function (GoTO) {
    
    GoTO.addEventListener("click", function (e) {
        
        e.preventDefault()
        document.querySelector(e.target.dataset.section).scrollIntoView({
            
            behavior:"smooth"
        })


    })
})

}

goToSomeWhere(bullets)
goToSomeWhere(links)
goToSomeWhere(linksLi)


// show and hide bullets options


let buttonsBullets=document.querySelectorAll(".setting-box .bullets-options button")
    

buttonsBullets.forEach(function (btn) {
        
    btn.addEventListener("click", function (e)
    {
        buttonsBullets.forEach(function (btns) {    
            btns.classList.remove("active")
        })

        e.target.classList.add("active")
        // console.log("Mahdi")
        if (e.target.dataset.bullet === "yes") {
            console.log("abdllei")
            document.querySelector(".bullets-boxes ul ").style.display = "block"
            window.localStorage.setItem("bullets-options","block")
        }
        else {
            document.querySelector(".bullets-boxes ul ").style.display = "none"
            window.localStorage.setItem("bullets-options","none")
            
            
        }
    })


    })




// reset default in the settings boxes


let reset=document.querySelector(".setting-box .reset")

reset.addEventListener("click", function () {
    
    window.localStorage.clear();
    window.location.reload()

})

// header toggle

let spans =document.querySelector(".header .spans")

spans.addEventListener("click", function (e) {
    
    document.querySelector(".header .links").classList.toggle("open");

})
































