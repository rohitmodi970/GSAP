// gsap.to("#box",{
//     x:1000 ,//to move in x-axis
//     duration: 2,//animate in 2 sec
//     delay:2 
// })
// gsap.to("#box2",{
//     x:500 ,//to move in x-axis
//     y:500,//to move in y-axis
//     duration: 4,//animate in 2 sec
//     delay:1
// })
// gsap.from("#box2",{
//     x:1000 ,//to move in x-axis
//     duration: 2,//animate in 2 sec
//     delay:2  
// })

// gsap.to("#box",{
//     x:1000 ,//to move in x-axis
//     duration: 2,//animate in 2 sec
//     delay:2,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     // scale:0.5,
    
// })
// gsap.from("#box",{
//     x:1000 ,//to move in x-axis
//     duration: 2,//animate in 2 sec
//     delay:2,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     // scale:0.5,
    
// })

// gsap.from("h1",{
//     opacity:0,//to move in x-axis
//     duration: 1,//animate in 2 sec
//     delay:2,
//     y:30,//translate in y
//     stagger:0.3,//ek ek kar ka run hoga in 0.3 sec
// })

// gsap.to("#box",{
//     x:1000 ,//to move in x-axis
//     duration: 2,//animate in 2 sec
//     delay:2,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     // scale:0.5,
//     repeat:1// only 1 + 1time
// })
gsap.to("#box",{
    x:2000 ,//to move in x-axis
    duration: 0.5,//animate in 2 sec
    delay:2,
    rotate:360,
    backgroundColor:"blue",
    borderRadius:"50%",
    repeat:-1,
    yoyo:true//for reverse 
})