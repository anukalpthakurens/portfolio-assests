(() => {
  const root = document.documentElement;
  const storageKey = "portfolio-theme";
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const menu = document.querySelector("[data-menu]");
  const menuBtn = document.querySelector("[data-menu-btn]");

  const applyTheme = (theme) => {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeToggle.title = theme === "light" ? "Switch to dark" : "Switch to light";
    }
  };

  const initial = (() => {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    return prefersLight ? "light" : "dark";
  })();

  applyTheme(initial);

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    localStorage.setItem(storageKey, next);
    applyTheme(next);
  });

  const closeMenu = () => {
    if (!menu) return;
    menu.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  };

  menuBtn?.addEventListener("click", () => {
    if (!menu) return;
    const isOpen = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (!menu) return;
    if (menu.contains(e.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  menu?.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", closeMenu));

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

})();
