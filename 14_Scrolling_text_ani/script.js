window.addEventListener("wheel",function(val){
    // console.log(val.deltaY)
    if (val.deltaY>0) {
        // console.log("Seedha scrolling")
        gsap.to(".marque",{
            transform:'translateX(-250%)',
            duration:4,
            repeat:-1,
            ease:'none'
        })
        gsap.to(".marque img",{
            rotate:180
        })
    }
    else{
        // console.log("reverse scrolling")
        gsap.to(".marque",{
            transform:'translateX(-0%)',
            duration:8,
            repeat:-1,
            ease:'none'
        })
        gsap.to(".marque img",{
            rotate:0
        })
    }
})