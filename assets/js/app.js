const root = document.documentElement;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = [...document.querySelectorAll(".nav-link")];
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const sections = [...document.querySelectorAll("main section[id]")];

const setMenuState = (isOpen) => {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  navPanel.classList.toggle("open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
};

const updateThemeControl = () => {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeColor.setAttribute("content", isDark ? "#101816" : "#f6f3ec");
};

menuToggle.addEventListener("click", () => {
  setMenuState(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

document.addEventListener("click", (event) => {
  if (
    menuToggle.getAttribute("aria-expanded") === "true" &&
    !navPanel.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMenuState(false);
  }
});

themeToggle.addEventListener("click", () => {
  const targetTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = targetTheme;
  localStorage.setItem("theme", targetTheme);
  updateThemeControl();
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

const updateActiveLink = () => {
  const currentSection = [...sections]
    .reverse()
    .find((section) => window.scrollY >= section.offsetTop - 180);

  navLinks.forEach((link) => {
    const isActive = currentSection && link.getAttribute("href") === `#${currentSection.id}`;
    link.classList.toggle("active", Boolean(isActive));
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const handleScroll = () => {
  updateHeader();
  updateActiveLink();
};

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    setMenuState(false);
  }
});

document.querySelector("#copyright-year").textContent = new Date().getFullYear();
updateThemeControl();
handleScroll();
