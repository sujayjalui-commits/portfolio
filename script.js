const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];

const syncActiveLink = () => {
  const position = window.scrollY + 140;
  let activeId = sections[0]?.id;

  for (const section of sections) {
    if (section.offsetTop <= position) {
      activeId = section.id;
    }
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("is-active", isActive);
  });
};

window.addEventListener("scroll", syncActiveLink, { passive: true });
window.addEventListener("load", syncActiveLink);
