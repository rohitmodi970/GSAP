var main = document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var imageDiv = document.querySelector("#image")

// main.addEventListener("click",function(){
//     console.log("Event performed")
// })

// main.addEventListener("mousemove",function(){
//     console.log("Event performed")
// })

// window.addEventListener("keypress",function(dets){
//     console.log(dets)
// })

// main.addEventListener("mousemove",function(dets){
//     console.log(dets)
// })

main.addEventListener("mousemove",function(dets){
    // console.log(dets.x,dets.y)
    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        duration:1,
    })
}) 

// imageDiv.addEventListener("click",function(){
//         console.log("Event performed")
//     })
// imageDiv.addEventListener("mouseenter",function(){
//         // console.log("Event performed")
//         gsap.to(cursor,{
//             scale:4
//         })
// })
// imageDiv.addEventListener("mouseleave",function(){
//         // console.log("Event performed")
//         gsap.to(cursor,{
//             scale:1
//         })
// })
imageDiv.addEventListener("mouseenter",function(){
    cursor.innerHTML = "View More"
        gsap.to(cursor,{
            scale:4
        })
})
imageDiv.addEventListener("mouseleave",function(){
        gsap.to(cursor,{
            scale:1
        })
})
