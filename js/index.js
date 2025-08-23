
let popUpEle = document.querySelector(".popup") , 
popUpKeys = document.querySelectorAll("#Gallary .item i") ,
popUpClose = popUpEle.querySelector(".close") ,
popUpImg = popUpEle.querySelector("img") ,
currentImgIndex ,
popUpIndicators = popUpEle.querySelectorAll(".indicators li") ,
popUpNext = popUpEle.querySelector(".next") , 
popUpPrev = popUpEle.querySelector(".previous" ),
imagesList = document.querySelectorAll("#Gallary img"),
popUpBox = popUpEle.querySelector(".box");

// function that closes and opens the popup
function togglePopUp(){
popUpEle.classList.toggle("show");
}

// function that updates the active indicator
function updateIndicators() {
    document.querySelector(".indicators ul li.active").classList.remove("active");
popUpIndicators[currentImgIndex].classList.add("active");
}

// function that sets the image src
function updatePopUpImg(newSrc){
popUpImg.setAttribute("src",newSrc);
}

// function that show the next image
function showNextImg(){
    currentImgIndex = (currentImgIndex >= imagesList.length - 1)? 0 : ++currentImgIndex ;
    let nextImgIndex = currentImgIndex ,
    nextImgSrc = imagesList[nextImgIndex].getAttribute("src") ;
    updatePopUpImg( nextImgSrc);
    updateIndicators();
}

// function that show the previous image
function showPrevImg(){
    currentImgIndex = (currentImgIndex <= 0)? imagesList.length - 1 : --currentImgIndex ;
    let prevImgIndex = currentImgIndex ,
    prevImgSrc = imagesList[prevImgIndex].getAttribute("src") ;
    updatePopUpImg( prevImgSrc);
    updateIndicators();
}

// function that opens the popup with same image
popUpKeys.forEach(function (popUpKey){
popUpKey.addEventListener("click" , function(){
let currentImgEle = popUpKey.parentElement.previousElementSibling, 
currentImgSrc = currentImgEle.getAttribute("src") ;
currentImgIndex = currentImgEle.dataset.index ;
updateIndicators();
updatePopUpImg(currentImgSrc);
    togglePopUp();
})
});

// function that closes the popup when clicking on close indicator
popUpClose.addEventListener("click", togglePopUp);

// function that closes the popup when clicking outside the box
popUpEle.addEventListener("click", togglePopUp);

// function that prevents closing the popup when clicking inside the box
popUpEle.querySelector(".box").addEventListener("click" ,function(event){
    event.stopPropagation();
});

// function that goes to next the image when clicking on the next indicator
popUpNext.addEventListener("click", showNextImg);

// function that goes to the previous image when clicking on the previous indicator
popUpPrev.addEventListener("click", showPrevImg);

// function that switches to the image when clicking its indicator
popUpIndicators.forEach((popUpIndicator) => {
    popUpIndicator.addEventListener("click", () => {
        let popUpIndicatorsArr = Array.from(popUpIndicators) ;
        currentImgIndex = popUpIndicatorsArr.indexOf(popUpIndicator) ;
        let currentImgSrc = imagesList[currentImgIndex].getAttribute("src");
        updatePopUpImg(currentImgSrc);
        updateIndicators();
    })
}) ;

// function that control the popup using keyboard
document.addEventListener("keydown", function (e) {
    if (e.key >= 1 && e.key <= 9) {
        if (e.key< imagesList.length) {
            currentImgIndex = e.key -1;
            let currentImgSrc = imagesList[currentImgIndex].getAttribute("src");
            updatePopUpImg(currentImgSrc);
            updateIndicators();
        }
    }

    if (e.key == "ArrowRight") {
        showNextImg();
    }

    if (e.key == "ArrowLeft") {
        showPrevImg();
    }

    if (e.key == "Escape") {
        if (popUpEle.classList.contains("show")) {
            togglePopUp();
        }
    }

   if (!( (e.key >= 1 && e.key <= 9) || 
       e.key === "ArrowRight" || 
       e.key === "ArrowLeft" || 
       e.key === "Escape" )
) {
    popUpBox.classList.add("invalidkey");
    popUpBox.addEventListener("animationend", function () {
        popUpBox.classList.remove("invalidkey");
    })
}

    if (e.key-1 == currentImgIndex) {
     popUpBox.classList.add("sameimg");
    popUpBox.addEventListener("animationend", function () {
        popUpBox.classList.remove("sameimg");
    })
    }

});

