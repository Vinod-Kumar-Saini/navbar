// GSAP animation for header
var tl = gsap.timeline();

tl.from("#header #heading", {
  x: -200,
  duration: 0.7
}, "<");

tl.from("#header li", {
  y: 100,
  duration: 0.6,
  stagger: 0.12
}, "<");

let tl1 = gsap.timeline({ paused: true });

tl1.to("#navsidebar #sidebar", {
  right: 0,
  duration: 0.4,
  ease: "power2.out"
});

tl1.from("#navsidebar li", {
  x: 100,
  opacity: 0,
  stagger: 0.15,
  duration: 0.4,
  ease: "power2.out"
}, "<");

let manu = document.getElementById("manu");
let close = document.getElementById("close");

manu.addEventListener("click", () => {
  tl1.play();
});

close.addEventListener("click", () => {
  tl1.reverse();
});




const beam = document.querySelector('.border-beam');
const colors = [
  'linear-gradient(90deg, transparent, #ff00cc, #00ffff, transparent)',
  'linear-gradient(90deg, transparent, #00ff88, #ff6600, transparent)',
  'linear-gradient(90deg, transparent, #0095ff, #ff0095, transparent)'
];
let index = 0;

setInterval(() => {
  beam.style.background = colors[index];
  index = (index + 1) % colors.length;
}, 1000);
