
  // N02-F03: show the latest published version + APK SHA-256 from
  // version.json (kept current by the publish-version-json workflow).
  // Stays hidden if the manifest cannot be loaded.
  (function () {
    fetch("version.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (!v || !v.version || !v.sha256) return;
        document.getElementById("release-version").textContent = "v" + v.version;
        document.getElementById("release-sha").textContent = v.sha256;
        document.getElementById("release-meta").hidden = false;
      })
      .catch(function () {});
  })();

  (function () {
    var dl = document.getElementById("download-apk");
    if (dl) {
      dl.addEventListener("click", function () {
        if (dl.dataset.opening) return;
        dl.dataset.opening = "1";
        // Let the Sakuga impact play out before the new tab takes focus.
        setTimeout(function () {
          var win = window.open("https://github.com/wandavenus/Noisegraph/releases/latest", "_blank", "noreferrer");
          if (win) {
            dl.done();
          } else {
            // Popup blocked: fall back to navigating this tab.
            window.location.href = "https://github.com/wandavenus/Noisegraph/releases/latest";
          }
          delete dl.dataset.opening;
        }, 850);
      });
    }
  })();

(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function setTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === "dark";

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", isDark ? "#232323" : "#ffffff");
    }

    if (themeIcon) themeIcon.textContent = isDark ? "☼" : "◐";
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  if (themeToggle) {
    let initialTheme = "light";

    try {
      initialTheme = localStorage.getItem("noisegraph-theme") || root.dataset.theme || "light";
    } catch (error) {
      // Theme switching still works when storage is unavailable.
    }

    setTheme(initialTheme);
    themeToggle.addEventListener("click", function () {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);

      try {
        localStorage.setItem("noisegraph-theme", nextTheme);
      } catch (error) {
        // Keep the current theme for this page view.
      }
    });
  }

  const menuToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
      menuToggle.querySelector("span").textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a, button").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.querySelector("span").textContent = "☰";
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
