window.addEventListener("load", () => {

    const tl = gsap.timeline();

    tl.to(".logo span:not(.x)",{
        opacity:1,
        scale:1,
        duration:0.3,
        stagger:0.1,
        ease:"back.out(2)"
    })

    .to(".x",{
        opacity:1,
        scale:1,
        duration:0.4,
        ease:"power3.out"
    })

    .to(".x",{
        scale:35,
        filter:"blur(8px)",
        duration:1.4,
        ease:"power4.inOut"
    })

    .to(".preloader",{
        opacity:0,
        duration:0.4
    });

});