/* =========================================================
   TrackMyTrader
   auth.js
   Part 1
   Authentication & Session Manager
========================================================= */

"use strict";

/* =========================================================
   Authentication Constants
========================================================= */

const AUTH_KEYS = {

  SESSION: "tmt_session",

  REMEMBER: "tmt_remember"

};

/* =========================================================
   Session Management
========================================================= */

function createSession(user) {

  localStorage.setItem(

    AUTH_KEYS.SESSION,

    JSON.stringify({

      loggedIn: true,

      loginTime: Date.now(),

      user: user.name

    })

  );

}


function destroySession() {

  localStorage.removeItem(AUTH_KEYS.SESSION);

}


function getSession() {

  const session = localStorage.getItem(

    AUTH_KEYS.SESSION

  );

  return session

    ? JSON.parse(session)

    : null;

}


function isLoggedIn() {

  const session = getSession();

  return session && session.loggedIn;

}

/* =========================================================
   Login
========================================================= */

function login(username, password) {
  username = username.trim();
  password = password.trim();

  if (username.length < 3) {
    showToast("Error", "Username is too short.", "error");
    return false;
  }
  if (password.length < 4) {
    showToast("Error", "Password is too short.", "error");
    return false;
  }

  const storedKey = "tmt_user_" + username;
  const storedData = localStorage.getItem(storedKey);
  let user;

  if (storedData) {
    const parsed = JSON.parse(storedData);
    if (parsed.password !== password) {
      showToast("Error", "Incorrect password.", "error");
      return false;
    }
    user = parsed;
    showToast("Login", "Welcome back, " + username + "!");
  } else {
    user = {
      ...DEFAULT_USER,
      name: username,
      password: password
    };
    localStorage.setItem(storedKey, JSON.stringify(user));
    showToast("Account Created", "Welcome, " + username + "! Your account has been created.");
    
    resetRoadmap();
    saveUser(user);

    createSession(user);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
    return true;
  }

  saveUser(user);
  createSession(user);
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 800);
  return true;
}


/* =========================================================
   Logout
========================================================= */

function logout() {

  destroySession();

  showToast("Logged out successfully.");

  setTimeout(() => {

    window.location.href = "login.html";

  }, 800);

}


/* =========================================================
   Remember Me
========================================================= */

function rememberUser(username) {

  localStorage.setItem(

    AUTH_KEYS.REMEMBER,

    username

  );

}


function getRememberedUser() {

  return localStorage.getItem(

    AUTH_KEYS.REMEMBER

  );

}


function clearRememberedUser() {

  localStorage.removeItem(

    AUTH_KEYS.REMEMBER

  );

}


/* =========================================================
   Login Form
========================================================= */

function initializeLoginForm() {
  console.log('initializeLoginForm called');

  const form = document.getElementById("loginForm");

  if (!form) return;

  const usernameInput = document.getElementById("loginUsername");
  const passwordInput = document.getElementById("loginPassword");
  const rememberBox = document.getElementById("rememberMe");

  const remembered = getRememberedUser();
  if (remembered && usernameInput) {
    usernameInput.value = remembered;
    if (rememberBox) {
      rememberBox.checked = true;
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = usernameInput ? usernameInput.value : "";
    const password = passwordInput ? passwordInput.value : "";
    const success = login(username, password);
    if (success) {
      if (rememberBox && rememberBox.checked) {
        rememberUser(username);
      } else {
        clearRememberedUser();
      }
    }
  });
}

/* =========================================================
   Protected Pages
========================================================= */

const PROTECTED_PAGES = [

  "dashboard.html",

  "roadmap.html",

  "resources.html",

  "progress.html",

  "rewards.html",

  "motivation.html",

  "settings.html"

];


/* =========================================================
   Public Pages
========================================================= */

const PUBLIC_PAGES = [

  "index.html",

  "login.html"

];


/* =========================================================
   Current Page
========================================================= */

function getCurrentPage() {

  const path = window.location.pathname;

  return path.substring(path.lastIndexOf("/") + 1);

}


/* =========================================================
   Route Protection
========================================================= */

function protectRoute() {

  const page = getCurrentPage();

  if (

    PROTECTED_PAGES.includes(page) &&

    !isLoggedIn()

  ) {

    window.location.replace("login.html");

  }

}


/* =========================================================
   Redirect Logged-In Users
========================================================= */

function redirectLoggedUser() {

  const page = getCurrentPage();

  if (

    PUBLIC_PAGES.includes(page) &&

    isLoggedIn() &&

    page === "login.html"

  ) {

    window.location.replace("dashboard.html");

  }

}


/* =========================================================
   Session Timeout
========================================================= */

const SESSION_DURATION =

  1000 * 60 * 60 * 24; // 24 Hours


function validateSession() {

  const session = getSession();

  if (!session) return;

  const now = Date.now();

  if (

    now - session.loginTime >

    SESSION_DURATION

  ) {

    destroySession();

    alert(

      "Session expired. Please login again."

    );

    window.location.replace("login.html");

  }

}


/* =========================================================
   Load User Name
========================================================= */

function loadCurrentUser() {

  const user = getUser();

  const elements = document.querySelectorAll(

    "#usernameDisplay,.username"

  );

  elements.forEach(function (element) {

    element.textContent = user.name;

  });

}


/* =========================================================
   Load User Level
========================================================= */

function loadUserLevel() {

  const user = getUser();

  const level = document.getElementById(

    "userLevel"

  );

  if (level) {

    level.textContent =

      "Level " + user.level;

  }

}


/* =========================================================
   Load Avatar
========================================================= */

function loadUserAvatar() {

  const user = getUser();

  const avatars = document.querySelectorAll(

    ".user-avatar"

  );

  avatars.forEach(function (img) {

    img.src = user.avatar;

    img.alt = user.name;

  });

}


/* =========================================================
   Update Header
========================================================= */

function initializeHeader() {

  loadCurrentUser();

  loadUserLevel();

  loadUserAvatar();

}


/* =========================================================
   Logout Button
========================================================= */

function initializeLogoutButton() {

  const logoutButton =

    document.getElementById(

      "logoutBtn"

    );

  if (!logoutButton) return;

  logoutButton.addEventListener(

    "click",

    logout

  );

}


/* =========================================================
   Authentication Bootstrap
========================================================= */

function initializeAuthentication() {

  protectRoute();

  redirectLoggedUser();

  validateSession();

  initializeLoginForm();

  initializeHeader();

  initializeLogoutButton();

}


/* =========================================================
   Auto Initialize
========================================================= */

document.addEventListener(

  "DOMContentLoaded",

  initializeAuthentication

);


/* =========================================================
   Console
========================================================= */

console.log(

  "auth.js loaded successfully."

);
