/* =====================================================
   TrackMyTrader
   settings.js
   Profile & App Preferences
   ===================================================== */

document.addEventListener("DOMContentLoaded", initializeSettingsPage);

let userProfile = {
  displayName: "",
  bio: "",
  avatar: "assets/logo.svg"
};

let appPreferences = {
  theme: "dark",
  notifications: true,
  animations: true,
  sounds: false,
  language: "English",
  autoSave: true
};

/* =====================================================
   Initialize
   ===================================================== */

function initializeSettingsPage() {

  loadProfile();

  loadPreferences();

  restoreUI();

  bindProfile();

  bindPreferences();
  
  renderProfileStats();

}

/* =====================================================
   Profile
   ===================================================== */

function loadProfile() {

  const user = getUser();

  userProfile.displayName = user.name || "Trader";

  userProfile.bio = user.bio || "";

  userProfile.avatar =
    user.avatar || "assets/logo.svg";

}

function bindProfile() {

  const nameInput =
    document.getElementById(
      "displayName"
    );

  const bioInput =
    document.getElementById(
      "profileBio"
    );

  const avatarInputs =
    document.querySelectorAll(
      "input[name='avatar']"
    );

  if (nameInput)
    nameInput.value = userProfile.displayName;

  if (bioInput)
    bioInput.value = userProfile.bio;

  avatarInputs.forEach(input => {

    input.checked =
      input.value === userProfile.avatar;

  });

  const saveButton =
    document.getElementById(
      "saveProfile"
    );

  if (saveButton) {

    saveButton.addEventListener(
      "click",
      saveProfile
    );

  }

  const resetButton =
    document.getElementById(
      "resetProfile"
    );

  if (resetButton) {

    resetButton.addEventListener(
      "click",
      resetProfile
    );

  }

}

function saveProfile() {

  const nameInput =
    document.getElementById(
      "displayName"
    );

  const bioInput =
    document.getElementById(
      "profileBio"
    );

  const selectedAvatar =
    document.querySelector(
      "input[name='avatar']:checked"
    );

  const displayName =
    nameInput
      ? nameInput.value.trim()
      : userProfile.displayName;

  const bio =
    bioInput
      ? bioInput.value.trim()
      : userProfile.bio;

  const avatar =
    selectedAvatar
      ? selectedAvatar.value
      : userProfile.avatar;

  const user = getUser();

  user.name = displayName;

  user.bio = bio;

  user.avatar = avatar;

  saveUser(user);

  userProfile = {
    displayName,
    bio,
    avatar
  };

  syncProfileHeader();

  if (typeof window.showToast === "function") {

    window.showToast(
      "Profile saved",
      "",
      "success"
    );

  }

}

function resetProfile() {

  loadProfile();

  const nameInput =
    document.getElementById(
      "displayName"
    );

  const bioInput =
    document.getElementById(
      "profileBio"
    );

  const avatarInputs =
    document.querySelectorAll(
      "input[name='avatar']"
    );

  if (nameInput)
    nameInput.value = userProfile.displayName;

  if (bioInput)
    bioInput.value = userProfile.bio;

  avatarInputs.forEach(input => {

    input.checked =
      input.value === userProfile.avatar;

  });

  if (typeof window.showToast === "function") {

    window.showToast(
      "Profile reset",
      "",
      "success"
    );

  }

}

function syncProfileHeader() {

  const elements =
    document.querySelectorAll(
      "#usernameDisplay,.username"
    );

  elements.forEach(element => {

    element.textContent =
      userProfile.displayName;

  });

  const avatars =
    document.querySelectorAll(
      ".user-avatar"
    );

  avatars.forEach(img => {

    img.src = userProfile.avatar;

    img.alt = userProfile.displayName;

  });

}

function renderProfileStats() {

  const level =
    document.getElementById(
      "profileLevelStat"
    );

  const xp =
    document.getElementById(
      "profileXPStat"
    );

  const tp =
    document.getElementById(
      "profileTPStat"
    );

  const lessons =
    document.getElementById(
      "profileLessonStat"
    );

  const joined =
    document.getElementById(
      "profileJoinedStat"
    );

  const user = getUser();

  const completed =
    getCompletedLessons ? getCompletedLessons() : 0;

  if (level)
    level.textContent =
      user.level || 1;

  if (xp)
    xp.textContent =
      user.xp || 0;

  if (tp)
    tp.textContent =
      user.tradePoints || 0;

  if (lessons)
    lessons.textContent = completed;

  if (joined) {

    joined.textContent =
      user.joined
        ? new Date(user.joined).toLocaleDateString()
        : "—";

  }

}

/* =====================================================
   Preferences
   ===================================================== */

function loadPreferences() {

  const saved =
    localStorage.getItem(
      "trackmytrader-user-settings"
    );

  if (!saved)
    return;

  try {

    appPreferences = {

      ...appPreferences,

      ...JSON.parse(saved)

    };

  } catch (error) {

    console.error(
      "Failed to load preferences.",
      error
    );

  }

}

function bindPreferences() {

  const theme =
    document.getElementById(
      "settingTheme"
    );

  if (theme) {

    theme.value =
      appPreferences.theme;

    theme.addEventListener(
      "change",
      onThemeChange
    );

  }

  const notifications =
    document.getElementById(
      "settingNotifications"
    );

  if (notifications) {

    notifications.checked =
      appPreferences.notifications;

    notifications.addEventListener(
      "change",
      () => updatePreference(
        "notifications",
        notifications.checked
      )
    );

  }

  const animations =
    document.getElementById(
      "settingAnimations"
    );

  if (animations) {

    animations.checked =
      appPreferences.animations;

    animations.addEventListener(
      "change",
      () => updatePreference(
        "animations",
        animations.checked
      )
    );

  }

  const sounds =
    document.getElementById(
      "settingSounds"
    );

  if (sounds) {

    sounds.checked =
      appPreferences.sounds;

    sounds.addEventListener(
      "change",
      () => updatePreference(
        "sounds",
        sounds.checked
      )
    );

  }

  const language =
    document.getElementById(
      "settingLanguage"
    );

  if (language) {

    language.value =
      appPreferences.language;

    language.addEventListener(
      "change",
      () => updatePreference(
        "language",
        language.value
      )
    );

  }

  const autoSave =
    document.getElementById(
      "settingAutoSave"
    );

  if (autoSave) {

    autoSave.checked =
      appPreferences.autoSave;

    autoSave.addEventListener(
      "change",
      () => updatePreference(
        "autoSave",
        autoSave.checked
      )
    );

  }

  const resetButton =
    document.getElementById(
      "resetSettings"
    );

  if (resetButton) {

    resetButton.addEventListener(
      "click",
      resetPreferences
    );

  }

  const exportButton =
    document.getElementById(
      "exportSettings"
    );

  if (exportButton) {

    exportButton.addEventListener(
      "click",
      exportPreferences
    );

  }

  const importButton =
    document.getElementById(
      "importSettings"
    );

  const importInput =
    document.getElementById(
      "importSettingsInput"
    );

  if (importButton && importInput) {

    importButton.addEventListener(
      "click",
      () => importInput.click()
    );

    importInput.addEventListener(
      "change",
      importPreferences
    );

  }

}

function restoreUI() {

  applyTheme(appPreferences.theme);

}

function updatePreference(key, value) {

  appPreferences[key] = value;

  persistPreferences();

  if (key === "theme")
    applyTheme(value);

}

function onThemeChange(event) {

  updatePreference(
    "theme",
    event.target.value
  );

}

function applyTheme(theme) {

  document.body.setAttribute(
    "data-theme",
    theme || appPreferences.theme
  );

}

function persistPreferences() {

  localStorage.setItem(
    "trackmytrader-user-settings",
    JSON.stringify(appPreferences)
  );

}

function resetPreferences() {

  if (!confirm("Reset all preferences?"))
    return;

  appPreferences = {
    theme: "dark",
    notifications: true,
    animations: true,
    sounds: false,
    language: "English",
    autoSave: true
  };

  persistPreferences();

  restoreUI();

  bindPreferences();

  if (typeof window.showToast === "function") {

    window.showToast(
      "Preferences reset",
      "",
      "success"
    );

  }

}

function exportPreferences() {

  const blob = new Blob(
    [JSON.stringify(appPreferences, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download =
    "trackmytrader-preferences.json";

  link.click();

  URL.revokeObjectURL(url);

  if (typeof window.showToast === "function") {

    window.showToast(
      "Preferences exported",
      "",
      "success"
    );

  }

}

function importPreferences(event) {

  const file = event.target.files[0];

  if (!file)
    return;

  const reader = new FileReader();

  reader.onload = e => {

    try {

      appPreferences = {
        ...appPreferences,
        ...JSON.parse(e.target.result)
      };

      persistPreferences();

      restoreUI();

      bindPreferences();

      if (typeof window.showToast === "function") {

        window.showToast(
          "Preferences imported",
          "",
          "success"
        );

      }

    } catch (error) {

      if (typeof window.showToast === "function") {

        window.showToast(
          "Invalid preference file",
          "",
          "error"
        );

      }

      console.error(error);

    }

  };

  reader.readAsText(file);

}
