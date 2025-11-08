// Typed JS

var typed = new Typed('#text',{
    strings: ['NFTs','Arts','Music'],
    typeSpeed:50,
    backSpeed:50,
    loop:true,
});

// const header = document.querySelector("[data-header]");
// let lastScrollPos = 0;
// const hideHeader = function (){
//     const isScrollBottom = lastScrollPos < window.scrollY;
//     if(isScrollBottom){
//         header.classList.add("hide")
//     }
//     else{
//         header.classList.remove("hide")
//     }
//     lastScrollPos = window.scrollY;
// }
// window.addEventListener("scroll", function(){
//     if(window.scrollY>=50){
//         header.classList.add("active");
//         hideHeader();
//     }
//     else{
//         header.classList.remove("active");
//     }
// })


// // Show Menu
// let bar = document.querySelector('.bars');
// let menu = document.querySelector('.menu');

// bar.addEventListener('click', ()=>{
//     menu.classList.toggle('show_menu');
// });

// Sliders 


// const sliders = document.querySelectorAll("[data-slider]");
// const sliderInit = function(currentSlider){

//     const sliderContainer = currentSlider.querySelector("[data-slider-container]");

//     const sliderPrevBtn = currentSlider.querySelector("[data-slider-prev]");
//     const sliderNextBtn = currentSlider.querySelector("[data-slider-next]");

//     const totalSliderVisibleItems = Number(getComputedStyle(currentSlider).getPropertyValue("--slider-item"));
//     const totalSliderItems = sliderContainer.childElementCount - totalSliderVisibleItems;

//     let currentSlidePos = 0;

//     const moveSliderItem = function (){
//         sliderContainer.style.transform = `translateX(-${sliderContainer.children[currentSlidePos].offsetLeft}px)`;    
//     }
//     const slideNext = function (){
//         const slideEnd = currentSlidePos >= totalSliderItems;

//         if(slideEnd){
//             currentSlidePos=0;
//         }
//         else{
//             currentSlidePos++;
//         }
//         moveSliderItem();
//     }
//     sliderNextBtn.addEventListener("click",slideNext);

//     const slidePrev = function (){

//         if(currentSlidePos<=0){
//             currentSlidePos=totalSliderItems;
//         }
//         else{
//             currentSlidePos--;
//         }
//         moveSliderItem();
//     }
//     sliderPrevBtn.addEventListener("click",slidePrev);
//     const dontHaveExtraItem = totalSliderItems <= 0;
//     if(dontHaveExtraItem){
//         sliderNextBtn.setAttribute("disabled","");
//         sliderPrevBtn.setAttribute("disabled","");
//     }

//     let autoSlideInterval;
//      const startAutoSlide = () => autoSlideInterval = setInterval(slideNext,3000);
//      startAutoSlide();
//      const stopAutoSlide = () => clearInterval(autoSlideInterval);

//     currentSlider.addEventListener("mouseover",stopAutoSlide);
//     currentSlider.addEventListener("mouseout",startAutoSlide);

//     window.addEventListener("resize",moveSliderItem);

// }


// for(let i=0, len = sliders.length; i < len ; i++){
//     sliderInit(sliders[i]);
// }