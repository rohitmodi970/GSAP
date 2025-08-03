var initialPath =`M 10 100 Q 500 100 990 100`
var finalPath = `M 10 100 Q 500 100 990 100`
var string = document.querySelector("#string")

// string.addEventListener("click",function(){
//     console.log("clicked")
// })
// string.addEventListener("mouseenter",function(){
//     console.log("entered")
// })
// string.addEventListener("mouseleave",function(){
//     console.log("leaved")
// })

// string.addEventListener("mousemove",function(dets){
//     console.log(dets)
//     console.log(dets.x)
//     console.log(dets.y)
// })
string.addEventListener("mousemove",function(dets){
    path =`M 10 100 Q ${dets.x} ${dets.y} 990 100`
    gsap.to("svg path",{
        attr:{d: path}, //attr means attribute , here we changing attribute with the help of gsap
        duration:0.3,
        ease:"power3.out"
    })
    // console.log(path)
})
string.addEventListener("mouseleave",function(){
    gsap.to("svg path",{
        attr:{d: finalPath}, 
        duration:1.5,
        // ease:"bounce.out",
        ease:"elastic.out(1,0.2)",
    })
})