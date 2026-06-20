/* =====================================================
   TrackMyTrader
   app.js
   Part 1
   Global Application Controller
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  initializeApplication();

});

/* =====================================================
   Storage Keys
===================================================== */

const SETTINGS_KEY =
  "trackmytrader-settings";

const THEME_KEY =
  "trackmytrader-theme";

/* =====================================================
   Global Settings
===================================================== */

const defaultSettings = {

  theme: "dark",

  animations: true,

  sound: false,

  sidebarCollapsed: false

};

let appSettings = {
  ...defaultSettings
};

/* =====================================================
   Initialize Application
===================================================== */

function initializeApplication() {

  loadSettings();

  applyTheme();

  initializeSidebar();

  initializeNavigation();

  initializeLoadingScreen();

  initializeAnimations();

}

/* =====================================================
   Theme Management
===================================================== */

function toggleTheme() {

  appSettings.theme =

    appSettings.theme === "dark"

      ? "light"

      : "dark";

  saveSettings();

  applyTheme();

}

function applyTheme() {

  document.body.setAttribute(

    "data-theme",

    appSettings.theme

  );

  localStorage.setItem(

    THEME_KEY,

    appSettings.theme

  );

}

/* =====================================================
   Theme Button
===================================================== */

const themeButton =
  document.getElementById(
    "themeToggle"
  );

if (themeButton) {

  themeButton.addEventListener(
    "click",
    toggleTheme
  );

}

/* =====================================================
   Settings
===================================================== */

function saveSettings() {

  localStorage.setItem(

    SETTINGS_KEY,

    JSON.stringify(
      appSettings
    )

  );

}

function loadSettings() {

  const saved =

    localStorage.getItem(
      SETTINGS_KEY
    );

  if (!saved)
    return;

  try {

    appSettings = {

      ...defaultSettings,

      ...JSON.parse(saved)

    };

  }

  catch (error) {

    console.error(
      "Settings load failed.",
      error
    );

  }

}/* =====================================================
   Sidebar
===================================================== */

let sidebar;
let sidebarOverlay;
let menuButton;

function initializeSidebar() {

  sidebar =
    document.getElementById(
      "sidebar"
    );

  sidebarOverlay =
    document.getElementById(
      "sidebarOverlay"
    );

  menuButton =
    document.getElementById(
      "menuToggle"
    );

  if (menuButton) {

    menuButton.addEventListener(
      "click",
      toggleSidebar
    );

  }

  if (sidebarOverlay) {

    sidebarOverlay.addEventListener(
      "click",
      closeSidebar
    );

  }

  if (
    appSettings.sidebarCollapsed &&
    window.innerWidth > 992
  ) {

    sidebar.classList.add(
      "collapsed"
    );

  }

}

function toggleSidebar() {

  if (!sidebar)
    return;

  if (window.innerWidth <= 992) {

    sidebar.classList.toggle(
      "open"
    );

    sidebarOverlay?.classList.toggle(
      "active"
    );

  } else {

    sidebar.classList.toggle(
      "collapsed"
    );

    appSettings.sidebarCollapsed =
      sidebar.classList.contains(
        "collapsed"
      );

    saveSettings();

  }

}

function closeSidebar() {

  sidebar?.classList.remove(
    "open"
  );

  sidebarOverlay?.classList.remove(
    "active"
  );

}

/* =====================================================
   Navigation
===================================================== */

function initializeNavigation() {

  const currentPage =
    location.pathname
      .split("/")
      .pop();

  document
    .querySelectorAll(
      ".sidebar a"
    )
    .forEach(link => {

      const href =
        link.getAttribute("href");

      if (href === currentPage) {

        link.classList.add(
          "active"
        );

      }

    });

}

/* =====================================================
   Close Sidebar On Resize
===================================================== */

window.addEventListener(
  "resize",
  () => {

    if (
      window.innerWidth > 992
    ) {

      closeSidebar();

    }

  }
);

/* =====================================================
   Keyboard Shortcuts
===================================================== */

document.addEventListener(
  "keydown",
  event => {

    if (
      event.ctrlKey &&
      event.key.toLowerCase() === "b"
    ) {

      event.preventDefault();

      toggleSidebar();

    }

    if (
      event.key === "Escape"
    ) {

      closeSidebar();

    }

  }
);

/* =====================================================
   Smooth Scroll
===================================================== */

document
  .querySelectorAll(
    'a[href^="#"]'
  )
  .forEach(link => {

    link.addEventListener(
      "click",
      event => {

        const target =
          document.querySelector(
            link.getAttribute(
              "href"
            )
          );

        if (!target)
          return;

        event.preventDefault();

        target.scrollIntoView({

          behavior: "smooth",

          block: "start"

        });

      }
    );

  });/* =====================================================
   Global Toast Notification
===================================================== */

function showToast(
  title,
  message,
  type = "success"
) {

  const toast =
    document.createElement("div");

  toast.className =
    `toast ${type}`;

  toast.innerHTML = `

        <div class="toast-content">

            <h4>

                ${title}

            </h4>

            <p>

                ${message}

            </p>

        </div>

    `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {

    toast.classList.add("show");

  });

  setTimeout(() => {

    toast.classList.remove("show");

    setTimeout(() => {

      toast.remove();

    }, 300);

  }, 3000);

}

/* =====================================================
   Loading Screen
===================================================== */

function initializeLoadingScreen() {

  const loader =
    document.getElementById(
      "loadingScreen"
    );

  if (!loader)
    return;

  window.addEventListener(
    "load",
    () => {

      loader.classList.add("hide");

      setTimeout(() => {

        loader.remove();

      }, 500);

    }
  );

}

/* =====================================================
   Scroll Reveal Animation
===================================================== */

function initializeAnimations() {

  if (!appSettings.animations)
    return;

  const observer =
    new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "show"
            );

          }

        });

      },

      {

        threshold: 0.15

      }

    );

  document
    .querySelectorAll(
      ".reveal"
    )
    .forEach(element => {

      observer.observe(
        element
      );

    });

}

/* =====================================================
   Utility Functions
===================================================== */

function debounce(
  callback,
  delay = 300
) {

  let timeout;

  return (...args) => {

    clearTimeout(timeout);

    timeout = setTimeout(
      () => callback(...args),
      delay
    );

  };

}

function throttle(
  callback,
  limit = 250
) {

  let waiting = false;

  return (...args) => {

    if (waiting)
      return;

    callback(...args);

    waiting = true;

    setTimeout(() => {

      waiting = false;

    }, limit);

  };

}

/* =====================================================
   Scroll To Top
===================================================== */

const scrollTopButton =
  document.getElementById(
    "scrollTop"
  );

if (scrollTopButton) {

  window.addEventListener(
    "scroll",

    throttle(() => {

      if (
        window.scrollY > 300
      ) {

        scrollTopButton.classList.add(
          "show"
        );

      } else {

        scrollTopButton.classList.remove(
          "show"
        );

      }

    }, 100)

  );

  scrollTopButton.addEventListener(
    "click",
    () => {

      window.scrollTo({

        top: 0,

        behavior: "smooth"

      });

    }
  );

}

/* =====================================================
   Global Helpers
===================================================== */

window.showToast = showToast;

window.debounce = debounce;

window.throttle = throttle;

/* =====================================================
   Save Before Exit
===================================================== */

window.addEventListener(
  "beforeunload",
  () => {

    saveSettings();

  }
);

/* =====================================================
   Final Startup
===================================================== */

window.addEventListener(
  "load",
  () => {

    initializeApplication();

    showToast(

      "TrackMyTrader",

      "Application loaded successfully."

    );

  }
);