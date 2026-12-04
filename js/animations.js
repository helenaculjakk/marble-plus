/* ==========================================================
   ANIMATIONS
   1. Sections fade up as you scroll to them.
   2. Cards and steps arrive one after another ("stagger").
   3. The top bar gets a soft shadow once you scroll down.
   All of this is switched off for people who turned off
   animations on their device.
   ========================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 1 + 2. Fade in on scroll ---------- */

// Every child of a "stagger" group fades in on its own,
// each a little later than the one before (--i = its number).
document.querySelectorAll(".stagger").forEach((group) => {
  Array.from(group.children).forEach((child, number) => {
    child.classList.add("reveal");
    child.style.setProperty("--i", number);
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      item.classList.remove("is-waiting");   // start the fade-in
      watcher.unobserve(item);               // only animate once

      // When it has finished, remove the fade-in settings so hover
      // and tap effects on cards feel quick again.
      setTimeout(() => {
        item.classList.remove("reveal");
        item.style.removeProperty("--i");
      }, 1600);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    // Things already on screen when the page opens are left visible
    const isBelowScreen = item.getBoundingClientRect().top > window.innerHeight;
    if (isBelowScreen) {
      item.classList.add("is-waiting");     // hide until it scrolls into view
      watcher.observe(item);
    }
  });
}


/* ---------- 3. Top bar shadow when scrolled ---------- */

const header = document.querySelector(".site-header");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
