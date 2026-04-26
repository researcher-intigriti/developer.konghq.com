document.addEventListener("DOMContentLoaded", function () {
  const darkModeSwitches = document.querySelectorAll(".dark-mode-switch");

  darkModeSwitches.forEach((el) => {
    el.addEventListener("click", () => {
      const previousMode = localStorage.getItem("mode") || "light";
      document.documentElement.classList.add("dark");
      localStorage.setItem("mode", "dark");
      document.documentElement.style.setProperty("color-scheme", "dark");

      if (typeof pendo !== 'undefined') {
        pendo.track('dark_mode_toggled', {
          selectedMode: 'dark',
          previousMode: previousMode,
          pageUrl: window.location.href,
        });
      }
    });
  });

  const lightModeSwitches = document.querySelectorAll(".light-mode-switch");

  lightModeSwitches.forEach((el) => {
    el.addEventListener("click", () => {
      const previousMode = localStorage.getItem("mode") || "light";
      document.documentElement.classList.remove("dark");
      localStorage.setItem("mode", "");
      document.documentElement.style.setProperty("color-scheme", "light");

      if (typeof pendo !== 'undefined') {
        pendo.track('dark_mode_toggled', {
          selectedMode: 'light',
          previousMode: previousMode,
          pageUrl: window.location.href,
        });
      }
    });
  });
});
