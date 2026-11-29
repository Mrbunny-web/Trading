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

const AUTH_SESSION_DURATION =

  1000 * 60 * 60 * 24; // 24 Hours

/* Passwords are stored as PBKDF2-SHA256 hashes with a per-account
   random salt. Plaintext passwords are never written to storage. */

const PASSWORD_HASH = {

  ALGORITHM: "PBKDF2",

  HASH: "SHA-256",

  ITERATIONS: 210000,

  SALT_BYTES: 16,

  KEY_BITS: 256

};

const MIN_PASSWORD_LENGTH = 8;

/* =========================================================
   Password Hashing
========================================================= */

function hashingAvailable() {

  return typeof crypto !== "undefined" &&

    crypto.subtle &&

    typeof crypto.subtle.deriveBits === "function";

}

function toHex(buffer) {

  return Array.from(new Uint8Array(buffer))

    .map(function (byte) {

      return byte.toString(16).padStart(2, "0");

    })

    .join("");

}

function randomSalt() {

  const bytes = new Uint8Array(PASSWORD_HASH.SALT_BYTES);

  crypto.getRandomValues(bytes);

  return toHex(bytes);

}

async function hashPassword(password, salt) {

  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(

    "raw",

    encoder.encode(password),

    PASSWORD_HASH.ALGORITHM,

    false,

    ["deriveBits"]

  );

  const bits = await crypto.subtle.deriveBits(

    {

      name: PASSWORD_HASH.ALGORITHM,

      salt: encoder.encode(salt),

      iterations: PASSWORD_HASH.ITERATIONS,

      hash: PASSWORD_HASH.HASH

    },

    key,

    PASSWORD_HASH.KEY_BITS

  );

  return toHex(bits);

}

/* Credentials stay in the per-account record; the app-level user
   object never carries a password or a hash. */

function publicUser(user) {

  const copy = { ...user };

  delete copy.password;

  delete copy.passwordHash;

  delete copy.salt;

  return copy;

}

/* =========================================================
   Session Management
========================================================= */

function createSession(user) {

  const now = Date.now();

  localStorage.setItem(

    AUTH_KEYS.SESSION,

    JSON.stringify({

      user: user.name,

      loginTime: now,

      expiresAt: now + AUTH_SESSION_DURATION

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

  if (!session) return null;

  try {

    const parsed = JSON.parse(session);

    if (

      !parsed ||

      typeof parsed.user !== "string" ||

      typeof parsed.expiresAt !== "number"

    ) {

      return null;

    }

    return parsed;

  } catch (error) {

    return null;

  }

}


function isLoggedIn() {

  const session = getSession();

  if (!session) return false;

  if (Date.now() > session.expiresAt) {

    destroySession();

    return false;

  }

  /* A session is only honoured while the account record it names
     still exists. This is still a client-side check: anyone with
     devtools access can create both records. Real authentication
     needs a server. */

  return localStorage.getItem("tmt_user_" + session.user) !== null;

}

/* =========================================================
   Login
========================================================= */

async function login(username, password) {
  username = username.trim();
  password = password.trim();

  if (username.length < 3) {
    showToast("Error", "Username is too short.", "error");
    return false;
  }
  if (!password) {
    showToast("Error", "Please enter your password.", "error");
    return false;
  }
  if (!hashingAvailable()) {
    showToast("Error", "This browser cannot hash passwords safely. Please use a current browser over HTTPS.", "error");
    return false;
  }

  const storedKey = "tmt_user_" + username;
  const storedData = localStorage.getItem(storedKey);
  let user;

  if (storedData) {
    const parsed = JSON.parse(storedData);

    if (parsed.passwordHash && parsed.salt) {
      const attempt = await hashPassword(password, parsed.salt);
      if (attempt !== parsed.passwordHash) {
        showToast("Error", "Incorrect password.", "error");
        return false;
      }
    } else if (typeof parsed.password === "string") {
      /* Legacy record written by an older version that stored the
         password in plaintext: verify it once, then replace it. */
      if (parsed.password !== password) {
        showToast("Error", "Incorrect password.", "error");
        return false;
      }
      delete parsed.password;
      parsed.salt = randomSalt();
      parsed.passwordHash = await hashPassword(password, parsed.salt);
      localStorage.setItem(storedKey, JSON.stringify(parsed));
    } else {
      showToast("Error", "Incorrect password.", "error");
      return false;
    }

    user = parsed;
    showToast("Login", "Welcome back, " + username + "!");
  } else {
    if (password.length < MIN_PASSWORD_LENGTH) {
      showToast("Error", "Password must be at least " + MIN_PASSWORD_LENGTH + " characters.", "error");
      return false;
    }

    const salt = randomSalt();

    user = {
      ...DEFAULT_USER,
      name: username,
      salt: salt,
      passwordHash: await hashPassword(password, salt)
    };
    localStorage.setItem(storedKey, JSON.stringify(user));
    showToast("Account Created", "Welcome, " + username + "! Your account has been created.");

    resetRoadmap();
    saveUser(publicUser(user));

    createSession(user);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
    return true;
  }

  saveUser(publicUser(user));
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

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const username = usernameInput ? usernameInput.value : "";
    const password = passwordInput ? passwordInput.value : "";

    let success = false;
    try {
      success = await login(username, password);
    } catch (error) {
      console.error("Login failed:", error);
      showToast("Error", "Something went wrong while signing in.", "error");
    }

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

function validateSession() {

  const session = getSession();

  if (!session) return;

  const now = Date.now();

  if (

    now > session.expiresAt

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
