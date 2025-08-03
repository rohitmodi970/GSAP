var menu = document.querySelector("#nav i")
var cross = document.querySelector("#full i")
var tl= gsap.timeline()
// var tl= gsap.timeline({paused:true})
tl.to("#full",{
    right:"0",
    duration:0.8,

})

tl.from("#full h4",{
    x:150,
    duration:0.5,
    stagger:0.28,
    opacity:0
})
tl.from("#full i",{
    opacity:0
})
tl.pause()
menu.addEventListener("click",function(){
    // console.log("Hello")
    tl.play()
})
cross.addEventListener("click",function(){
    // console.log("Hello")
    tl.reverse()
})