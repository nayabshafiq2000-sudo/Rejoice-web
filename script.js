// cursor effect \\
function cursorEffect() {
  const curser = document.getElementById("curser");

  const main = document.querySelector(".page1-content");
  main.addEventListener("mouseenter", () => {
    main.addEventListener("mousemove", (e) => {
      // console.log(e.clientX, e.clientY)
      gsap.to(curser, {
        x: e.clientX,
        y: e.clientY,
        scale: 1,
      });
    });
  });
  main.addEventListener("mouseleave", () => {
    gsap.to(curser, {
      scale: 0,
    });
  });
}
cursorEffect();


const timeline = gsap.timeline();

timeline.from(".loader h3", {
    x: 100,
    duration: 1,
    stagger: 0.3,
    opacity: 0,
})
timeline.to(".loader h3", {
    x: -20,
    opacity: 0,
    stagger: 0.3
})
timeline.to(".loader",{
    display: "none"
})
timeline.from("#page1 .page1-content h1 span", {
    y: 100,
    stagger: 0.1,
    opacity: 0,
    duration: 1
})

gsap.registerPlugin(ScrollTrigger);

gsap.from("#page3 .card-container", {
  y: "1000%",
  scrollTrigger: {
    trigger: "#page3",
    start: "top 100%",
    end: "top 0%",
    scrub: 2,
    // markers: true
  }
})
gsap.to("#page7 video", {
  width: "80%",
  scrollTrigger: {
    trigger: "#page7",
    start: "top 70%",
    end: "top 0%",
    scrub: 3,
    // markers: true
  }
});

function sliderAnimation() {
    var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: true,
  },
  
});

}
sliderAnimation();