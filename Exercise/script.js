
<script>
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE MENU
  const button = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");

  if (button && menu) {
    button.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // HERO ANIMATION
  const hero = document.querySelector(".hero");

  if (!hero) return;

  const title = hero.querySelector("h1");
  const intro = hero.querySelector("h1 + p");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function move(x, y) {
    if (title) {
      title.style.translate = `${x * 30}px ${y * 20}px`;
    }

    if (intro) {
      intro.style.translate = `${x * 15}px ${y * 10}px`;
    }
  }

  if (!reducedMotion) {
    hero.addEventListener("pointermove", event => {
      const box = hero.getBoundingClientRect();

      if (!box.width || !box.height) return;

      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;

      move(x, y);
    });

    hero.addEventListener("pointerleave", () => {
      move(0, 0);
    });
  }

});
</script>
