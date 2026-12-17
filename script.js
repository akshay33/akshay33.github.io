document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });
}

const robot = document.querySelector(".robot-scene");
const robotHead = robot && robot.querySelector(".robot-head");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (robot && robotHead && !prefersReducedMotion) {
  const maxX = 9;
  const maxY = 5;
  let pointer = null;
  let frame = 0;

  const look = () => {
    frame = 0;
    if (!pointer) {
      robot.style.setProperty("--look-x", "0px");
      robot.style.setProperty("--look-y", "0px");
      return;
    }
    const box = robotHead.getBoundingClientRect();
    const dx = pointer.x - (box.left + box.width / 2);
    const dy = pointer.y - (box.top + box.height / 2);
    const distance = Math.hypot(dx, dy) || 1;
    const pull = Math.min(distance / 300, 1);
    robot.style.setProperty("--look-x", `${((dx / distance) * maxX * pull).toFixed(1)}px`);
    robot.style.setProperty("--look-y", `${((dy / distance) * maxY * pull).toFixed(1)}px`);
  };

  const track = (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(look);
  };

  window.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("pointerdown", track, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    pointer = null;
    if (!frame) frame = requestAnimationFrame(look);
  });
  window.addEventListener("scroll", () => {
    if (pointer && !frame) frame = requestAnimationFrame(look);
  }, { passive: true });
}
