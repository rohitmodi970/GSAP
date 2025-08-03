gsap.to("#page2 h1",{
    transform:"translateX(-210%)",
    scrollTrigger:{
        trigger:"#page2",
        scroller:"body",
        markers:true,
        start:"top 0%",
        end:"top -150%",
        scrub:2,
        pin:true
    }
})
//hum log jabbhi pin property use karega to hamesha parent pa lagayenga , like here #page2