const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const typedText = document.getElementById("typedText");
const phrases = [
  "Staff Augmentation",
  "RPO",
  "Proposal Development",
  "Workforce Strategy"
];

if (typedText) {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeSpeed = 90;
  const deleteSpeed = 45;
  const pauseSpeed = 1200;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      typedText.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        deleting = true;
        window.setTimeout(tick, pauseSpeed);
        return;
      }
    } else {
      charIndex -= 1;
      typedText.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    window.setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
  };

  tick();
}
