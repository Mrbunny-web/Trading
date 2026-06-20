/* =========================================================
   TrackMyTrader
   ui.js
   Part 1
   Shared UI Utilities
========================================================= */

"use strict";

/* =========================================================
   DOM Helpers
========================================================= */

function $(selector) {

    return document.querySelector(selector);

}

function $$(selector) {

    return document.querySelectorAll(selector);

}


/* =========================================================
   Toast Notification
========================================================= */

let toastTimeout = null;

function showToast(title, message = "", type = "success") {

    const toast = $("#toast");

    if (!toast) {

        console.log(`${title}: ${message}`);

        return;

    }

    clearTimeout(toastTimeout);

    toast.textContent = "";

    const titleEl = document.createElement("h4");

    titleEl.textContent = title;

    const messageEl = document.createElement("p");

    messageEl.textContent = message;

    toast.innerHTML = "";

    toast.appendChild(titleEl);

    if (message) {

        toast.appendChild(messageEl);

    }

    toast.className = "toast";

    toast.classList.add("show");

    toast.classList.add(type);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* =========================================================
   Loading Spinner
========================================================= */

function showLoader() {

    const loader = $("#loader");

    if (loader) {

        loader.style.display = "flex";

    }

}

function hideLoader() {

    const loader = $("#loader");

    if (loader) {

        loader.style.display = "none";

    }

}


/* =========================================================
   Progress Bar
========================================================= */

function updateProgressBar(id, value) {

    const bar = document.getElementById(id);

    if (!bar) return;

    const percentage = Math.max(

        0,

        Math.min(100, value)

    );

    bar.style.width = percentage + "%";

}


/* =========================================================
   Counter Animation
========================================================= */

function animateCounter(id, target, duration = 1200) {

    const element = document.getElementById(id);

    if (!element) return;

    let current = 0;

    const step = target / (duration / 16);

    const timer = setInterval(() => {

        current += step;

        if (current >= target) {

            current = target;

            clearInterval(timer);

        }

        element.textContent = Math.floor(current);

    }, 16);

}


/* =========================================================
   Smooth Scroll
========================================================= */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   Scroll Button
========================================================= */

function initializeScrollButton() {

    const button = document.getElementById(

        "scrollTopBtn"

    );

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    });

    button.addEventListener(

        "click",

        scrollToTop

    );

}


/* =========================================================
   Mobile Sidebar
========================================================= */

function toggleSidebar() {

    const sidebar = document.querySelector(

        ".sidebar"

    );

    if (!sidebar) return;

    sidebar.classList.toggle("open");

}

function initializeSidebarToggle() {

    const button = document.getElementById(

        "sidebarToggle"

    );

    if (!button) return;

    button.addEventListener(

        "click",

        toggleSidebar

    );

}


/* =========================================================
   Card Hover Enhancement
========================================================= */

function initializeCardEffects() {

    const cards = document.querySelectorAll(

        ".dashboard-card, .stat-card"

    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =

                "translateY(-6px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

}


/* =========================================================
   Auto Bootstrap (Part 1)
========================================================= */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        initializeScrollButton();

        initializeSidebarToggle();

        initializeCardEffects();

    }

);

console.log("✅ ui.js Part 1 loaded");
/* =========================================================
   TrackMyTrader
   ui.js
   Part 2
   Modals • Theme • Utilities
========================================================= */

"use strict";

/* =========================================================
   Modal Functions
========================================================= */

function openModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.add("show");

}

function closeModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.remove("show");

}

function initializeModals() {

    document.querySelectorAll("[data-modal]").forEach(button => {

        button.addEventListener("click", () => {

            openModal(button.dataset.modal);

        });

    });

    document.querySelectorAll("[data-close]").forEach(button => {

        button.addEventListener("click", () => {

            closeModal(button.dataset.close);

        });

    });

}


/* =========================================================
   Fade In On Scroll
========================================================= */

function initializeScrollAnimations() {

    const elements = document.querySelectorAll(

        ".fade-up,.fade-in,.slide-left,.slide-right"

    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    }, {

        threshold: 0.15

    });

    elements.forEach(element => observer.observe(element));

}


/* =========================================================
   Ripple Button Effect
========================================================= */

function initializeRippleEffect() {

    document.querySelectorAll(

        ".primary-btn,.secondary-btn,.danger-btn"

    ).forEach(button => {

        button.addEventListener("click", function (event) {

            const ripple = document.createElement("span");

            ripple.className = "ripple";

            const rect = this.getBoundingClientRect();

            ripple.style.left =

                event.clientX - rect.left + "px";

            ripple.style.top =

                event.clientY - rect.top + "px";

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);

        });

    });

}


/* =========================================================
   Theme
========================================================= */

function applyTheme(theme) {

    document.documentElement.setAttribute(

        "data-theme",

        theme

    );

}

function toggleTheme() {

    const current =

        document.documentElement.getAttribute("data-theme")

        || "dark";

    const next =

        current === "dark"

            ? "light"

            : "dark";

    applyTheme(next);

    if (typeof updateSettings === "function") {

        updateSettings({

            darkMode: next === "dark"

        });

    }

}


/* =========================================================
   Copy To Clipboard
========================================================= */

async function copyText(text) {

    try {

        await navigator.clipboard.writeText(text);

        showToast("Copied to clipboard!");

    }

    catch {

        showToast("Unable to copy.", "error");

    }

}


/* =========================================================
   Date Helper
========================================================= */

function formatLongDate(date = new Date()) {

    return new Intl.DateTimeFormat(

        "en-US",

        {

            weekday: "long",

            year: "numeric",

            month: "long",

            day: "numeric"

        }

    ).format(date);

}


/* =========================================================
   Number Formatter
========================================================= */

function formatNumber(value) {

    return new Intl.NumberFormat().format(value);

}


/* =========================================================
   Button Loading
========================================================= */

function setButtonLoading(button, loading = true) {

    if (!button) return;

    if (loading) {

        button.dataset.original = button.innerHTML;

        button.disabled = true;

        button.innerHTML = "Loading...";

    }

    else {

        button.disabled = false;

        button.innerHTML =

            button.dataset.original ||

            button.innerHTML;

    }

}


/* =========================================================
   Confirmation Dialog
========================================================= */

function confirmAction(message) {

    return window.confirm(message);

}


/* =========================================================
   Auto Bootstrap
========================================================= */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        initializeModals();

        initializeRippleEffect();

        initializeScrollAnimations();

    }

);


/* =========================================================
   Console
========================================================= */

console.log("✅ ui.js loaded successfully.");