/* ==========================================================
   MENU: opens and closes the menu on phones.
   ========================================================== */

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : ""; // stop the page scrolling behind the menu
}

// Tap the menu button: open if closed, close if open
menuButton.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("is-open"));
});

// Tap a link inside the menu: close the menu
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Press Escape: close the menu
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
