/* =========================================================
   Default Roadmap (all modules/lessons un-completed)
   ========================================================= */
const DEFAULT_ROADMAP = [
  {
    id: 1,
    level: "Beginner",
    title: "Stage 1 — Forex Foundations",
    description: "Learn the basics of Forex.",
    xpReward: 0,
    tradePoints: 0,
    completed: false,
    lessons: [
      { id: 1, title: "What is Forex?", completed: false, xp: 10 },
      { id: 2, title: "History of Forex Market", completed: false, xp: 10 },
      { id: 3, title: "Currency Pairs", completed: false, xp: 10 },
      { id: 4, title: "Major Pairs", completed: false, xp: 10 },
      { id: 5, title: "Minor Pairs", completed: false, xp: 10 },
      { id: 6, title: "Exotic Pairs", completed: false, xp: 10 },
      { id: 7, title: "Pips", completed: false, xp: 10 },
      { id: 8, title: "Lots", completed: false, xp: 10 },
      { id: 9, title: "Spread", completed: false, xp: 10 },
      { id: 10, title: "Leverage & Margin", completed: false, xp: 10 }
    ]
  },
  /* ---- Stages 2-7 use the same shape ---- */
];

/* ---------------------------------------------------------
   Reset the roadmap to the pristine default state
   --------------------------------------------------------- */
function resetRoadmap() {
  const fresh = JSON.parse(JSON.stringify(DEFAULT_ROADMAP));
  StorageManager.save(STORAGE_KEYS.ROADMAP, fresh);
}

/* =========================================================
   TrackMyTrader
   storage.js
   Part 1
   Local Storage Manager
========================================================= */

"use strict";

/* =========================================================
   Storage Keys
========================================================= */

const STORAGE_KEYS = {
  USER: "tmt_user",
  PROGRESS: "tmt_progress",
  SETTINGS: "tmt_settings",
  REWARDS: "tmt_rewards",
  ACHIEVEMENTS: "tmt_achievements",
  STREAK: "tmt_streak",
  RESOURCES: "tmt_resources",
  ROADMAP: "tmt_roadmap"
};

/* =========================================================
   Default User
========================================================= */

const DEFAULT_USER = {
  name: "Trader",
  level: 1,
  xp: 0,
  tradePoints: 0,
  avatar: "assets/logo.svg",
  joined: new Date().toISOString()
};

/* =========================================================
   Default Progress
========================================================= */

const DEFAULT_PROGRESS = {
  completedLessons: [],
  completedResources: [],
  completedStages: [],
  overallProgress: 0,
  studyHours: 0,
  streak: 0,
  lastStudyDate: null
};

/* =========================================================
   Default Rewards
========================================================= */

const DEFAULT_REWARDS = {
  points: 0,
  history: [],
  unlocked: []
};

/* =========================================================
   Default Settings
========================================================= */

const DEFAULT_SETTINGS = {
  darkMode: true,
  notifications: true,
  sound: false,
  language: "en"
};

/* =========================================================
   Default Achievements
========================================================= */

const DEFAULT_ACHIEVEMENTS = [];

/* =========================================================
   Storage Manager
========================================================= */

const StorageManager = {

  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  load(key, fallback = null) {

    try {

      const data = localStorage.getItem(key);

      if (!data) return fallback;

      return JSON.parse(data);

    } catch (error) {

      console.error("Storage load failed:", error);

      return fallback;

    }

  },

  remove(key) {

    localStorage.removeItem(key);

  },

  clear() {

    localStorage.clear();

  }

};

/* =========================================================
   User Methods
========================================================= */

function getUser() {

  return StorageManager.load(
    STORAGE_KEYS.USER,
    DEFAULT_USER
  );

}

function saveUser(user) {

  StorageManager.save(
    STORAGE_KEYS.USER,
    user
  );

}

function updateUser(values) {

  const user = getUser();

  Object.assign(user, values);

  saveUser(user);

}

/* =========================================================
   Progress Methods
========================================================= */

function getProgress() {

  return StorageManager.load(
    STORAGE_KEYS.PROGRESS,
    DEFAULT_PROGRESS
  );

}

function saveProgress(progress) {

  StorageManager.save(
    STORAGE_KEYS.PROGRESS,
    progress
  );

}

function completeLesson(id) {

  const progress = getProgress();

  if (!progress.completedLessons.includes(id)) {

    progress.completedLessons.push(id);

  }

  saveProgress(progress);

}

function completeResource(id) {

  const progress = getProgress();

  if (!progress.completedResources.includes(id)) {

    progress.completedResources.push(id);

  }

  saveProgress(progress);

}

/* =========================================================
   TradePoints
========================================================= */

function getTradePoints() {

  return getUser().tradePoints;

}

function addTradePoints(points) {

  const user = getUser();

  user.tradePoints += points;

  saveUser(user);

}

function spendTradePoints(points) {

  const user = getUser();

  if (user.tradePoints < points) {

    return false;

  }

  user.tradePoints -= points;

  saveUser(user);

  return true;

}

/* =========================================================
   XP & Levels
========================================================= */

function addXP(amount) {

  const user = getUser();

  user.xp += amount;

  while (user.xp >= user.level * 100) {

    user.xp -= user.level * 100;

    user.level++;

  }

  saveUser(user);

}

/* =========================================================
   Achievement Management
========================================================= */

function getAchievements() {

  return StorageManager.load(
    STORAGE_KEYS.ACHIEVEMENTS,
    DEFAULT_ACHIEVEMENTS
  );

}

function saveAchievements(achievements) {

  StorageManager.save(
    STORAGE_KEYS.ACHIEVEMENTS,
    achievements
  );

}

function unlockAchievement(id) {

  const achievements = getAchievements();

  if (!achievements.includes(id)) {

    achievements.push(id);

    saveAchievements(achievements);

  }

}

/* =========================================================
   Rewards Management
========================================================= */

function getRewards() {

  return StorageManager.load(
    STORAGE_KEYS.REWARDS,
    DEFAULT_REWARDS
  );

}

function saveRewards(rewards) {

  StorageManager.save(
    STORAGE_KEYS.REWARDS,
    rewards
  );

}

function addRewardHistory(title, points) {

  const rewards = getRewards();

  rewards.history.unshift({

    title,

    points,

    date: new Date().toLocaleString()

  });

  saveRewards(rewards);

}

/* =========================================================
   Settings
========================================================= */

function getSettings() {

  return StorageManager.load(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );

}

function saveSettings(settings) {

  StorageManager.save(
    STORAGE_KEYS.SETTINGS,
    settings
  );

}

function updateSettings(values) {

  const settings = getSettings();

  Object.assign(settings, values);

  saveSettings(settings);

}

/* =========================================================
   Study Streak
========================================================= */

function updateStudyStreak() {

  const progress = getProgress();

  const today = new Date().toDateString();

  if (progress.lastStudyDate === today) {

    return;

  }

  const yesterday = new Date();

  yesterday.setDate(yesterday.getDate() - 1);

  if (progress.lastStudyDate === yesterday.toDateString()) {

    progress.streak++;

  } else {

    progress.streak = 1;

  }

  progress.lastStudyDate = today;

  saveProgress(progress);

}

/* =========================================================
   Export Progress
========================================================= */

function exportProgress() {

  const data = {

    user: getUser(),

    progress: getProgress(),

    rewards: getRewards(),

    settings: getSettings(),

    achievements: getAchievements()

  };

  const blob = new Blob(

    [JSON.stringify(data, null, 2)],

    { type: "application/json" }

  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "TrackMyTrader_Backup.json";

  link.click();

  URL.revokeObjectURL(url);

}

/* =========================================================
   Import Progress
========================================================= */

function importProgress(file) {

  const reader = new FileReader();

  reader.onload = function (event) {

    try {

      const data = JSON.parse(event.target.result);

      if (data.user) saveUser(data.user);

      if (data.progress) saveProgress(data.progress);

      if (data.rewards) saveRewards(data.rewards);

      if (data.settings) saveSettings(data.settings);

      if (data.achievements) {

        saveAchievements(data.achievements);

      }

      alert("Progress imported successfully!");

      location.reload();

    } catch (error) {

      alert("Invalid backup file.");

      console.error(error);

    }

  };

  reader.readAsText(file);

}

/* =========================================================
   Reset Application
========================================================= */

function resetApplication() {

  if (!confirm("Reset all TrackMyTrader data?")) {

    return;

  }

  localStorage.removeItem(STORAGE_KEYS.USER);

  localStorage.removeItem(STORAGE_KEYS.PROGRESS);

  localStorage.removeItem(STORAGE_KEYS.SETTINGS);

  localStorage.removeItem(STORAGE_KEYS.REWARDS);

  localStorage.removeItem(STORAGE_KEYS.ACHIEVEMENTS);

  localStorage.removeItem(STORAGE_KEYS.STREAK);

  localStorage.removeItem(STORAGE_KEYS.RESOURCES);

  localStorage.removeItem(STORAGE_KEYS.ROADMAP);

  initializeStorage();

  location.reload();

}

/* =========================================================
   Initialize Storage
========================================================= */

function initializeStorage() {

  if (!localStorage.getItem(STORAGE_KEYS.USER)) {

    saveUser(DEFAULT_USER);

  }

  if (!localStorage.getItem(STORAGE_KEYS.PROGRESS)) {

    saveProgress(DEFAULT_PROGRESS);

  }

  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {

    saveSettings(DEFAULT_SETTINGS);

  }

  if (!localStorage.getItem(STORAGE_KEYS.REWARDS)) {

    saveRewards(DEFAULT_REWARDS);

  }

  if (!localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS)) {

    saveAchievements(DEFAULT_ACHIEVEMENTS);

  }

}

/* =========================================================
   Utility Functions
========================================================= */

function calculateOverallProgress() {

  const progress = getProgress();

  const lessonPercent =
    (progress.completedLessons.length / 70) * 100;

  const resourcePercent =
    (progress.completedResources.length / 21) * 100;

  return Math.round(

    (lessonPercent + resourcePercent) / 2

  );

}

function formatDate(date) {

  return new Date(date).toLocaleDateString();

}

/* =========================================================
   Auto Initialize
========================================================= */

initializeStorage();

console.log("storage.js loaded successfully.");
