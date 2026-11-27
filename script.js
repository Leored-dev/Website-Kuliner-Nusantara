const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".nav-menu");
const navLinks = menu.querySelectorAll('a[href^="#"]');

function setActiveNavLink(hash) {
  navLinks.forEach(link => {
    const isActive = link.hash === hash;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

hamburger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isOpen);
  hamburger.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.getElementById(this.hash.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveNavLink(this.hash);
    target.scrollIntoView({ behavior: "smooth" });

    if (this.closest(".nav-menu")) {
      menu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Buka menu");
    }
  });
});

if (window.location.hash) {
  setActiveNavLink(window.location.hash);
}
