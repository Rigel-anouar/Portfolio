/* RIGEL Hero Atmospheric Starfield — subtle, calm, respects reduced motion */
(function () {
  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof particlesJS !== "function") return;

  particlesJS("particles-js", {
    particles: {
      number: {
        value: 52,
        density: {
          enable: true,
          value_area: 900
        }
      },
      color: {
        value: ["#a5b4fc", "#c4b5fd", "#ffffff"]
      },
      shape: {
        type: "circle",
        stroke: { width: 0, color: "#000000" }
      },
      opacity: {
        value: 0.34,
        random: true,
        anim: {
          enable: !prefersReduced,
          speed: 0.45,
          opacity_min: 0.1,
          sync: false
        }
      },
      size: {
        value: 2.6,
        random: true,
        anim: { enable: false }
      },
      line_linked: {
        enable: true,
        distance: 155,
        color: "#6d5bd0",
        opacity: 0.18,
        width: 1
      },
      move: {
        enable: !prefersReduced,
        speed: 1.15,
        direction: "none",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: { enable: false }
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: !prefersReduced, mode: "grab" },
        onclick: { enable: false, mode: "push" },
        resize: true
      },
      modes: {
        grab: {
          distance: 150,
          line_linked: { opacity: 0.38 }
        }
      }
    },
    retina_detect: true
  });
})();
