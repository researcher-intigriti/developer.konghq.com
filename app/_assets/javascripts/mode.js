document.addEventListener("DOMContentLoaded", function () {
  const darkModeSwitches = document.querySelectorAll(".dark-mode-switch");

  darkModeSwitches.forEach((el) => {
    el.addEventListener("click", () => {
      document.documentElement.classList.add("dark");
      localStorage.setItem("mode", "dark");
      document.documentElement.style.setProperty("color-scheme", "dark");

      if (typeof pendo !== 'undefined') {
        pendo.track('dark_mode_toggled', {
          selectedMode: 'dark',
          pageUrl: window.location.href
        });
      }
    });
  });

  const lightModeSwitches = document.querySelectorAll(".light-mode-switch");

  lightModeSwitches.forEach((el) => {
    el.addEventListener("click", () => {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("mode", "");
      document.documentElement.style.setProperty("color-scheme", "light");

      if (typeof pendo !== 'undefined') {
        pendo.track('dark_mode_toggled', {
          selectedMode: 'light',
          pageUrl: window.location.href
        });
      }
    });
  });
});
