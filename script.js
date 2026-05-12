// LOADER

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  setTimeout(() => {

    loader.style.opacity = "0";
    loader.style.visibility = "hidden";

  }, 1800);

});

// SCROLL REVEAL

ScrollReveal({

  distance: "80px",
  duration: 2000,
  delay: 200

});

ScrollReveal().reveal(".hero-content", {
  origin: "top"
});

ScrollReveal().reveal(".about-image", {
  origin: "left"
});

ScrollReveal().reveal(".about-content", {
  origin: "right"
});

ScrollReveal().reveal(".card", {
  origin: "bottom",
  interval: 200
});

ScrollReveal().reveal(".gallery-container img", {
  origin: "bottom",
  interval: 150
});

ScrollReveal().reveal(".contact-box", {
  origin: "bottom"
});

// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX - 125 + "px";
  glow.style.top = e.clientY - 125 + "px";

});

// PARALLAX HERO

window.addEventListener("scroll", () => {

  const scroll = window.scrollY;

  document.querySelector(".hero").style.backgroundPositionY =
    scroll * 0.5 + "px";

});

// FLOATING EFFECT

const flowers = document.querySelectorAll(".floating-flower");

flowers.forEach((flower, index) => {

  document.addEventListener("mousemove", (e) => {

    let speed = (index + 1) * 0.015;

    let x = (window.innerWidth - e.pageX * speed) / 100;

    let y = (window.innerHeight - e.pageY * speed) / 100;

    flower.style.transform =
      `translate(${x}px, ${y}px)`;

  });

});
// FLOWER ITEM ANIMATION

ScrollReveal().reveal(".flower-item", {

  origin: "bottom",
  interval: 200

});