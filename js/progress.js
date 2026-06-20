/* =====================================================
   TrackMyTrader
   progress.js
   Part 1
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  initializeProgressPage();

});

let overallProgressBar;
let overallProgressText;

let totalXPElement;
let totalTradePointElement;

let completedLessonsElement;
let totalLessonsElement;

let completedModulesElement;
let totalModulesElement;

/* =====================================================
   Initialize
===================================================== */

function initializeProgressPage() {

  overallProgressBar =
    document.getElementById("overallProgressBar");

  overallProgressText =
    document.getElementById("overallProgressText");

  totalXPElement =
    document.getElementById("totalXP");

  totalTradePointElement =
    document.getElementById("totalTradePoints");

  completedLessonsElement =
    document.getElementById("completedLessons");

  totalLessonsElement =
    document.getElementById("totalLessons");

  completedModulesElement =
    document.getElementById("completedModules");

  totalModulesElement =
    document.getElementById("totalModules");

  updateProgressDashboard();

  renderModuleProgress();

}

/* =====================================================
   Update Dashboard
===================================================== */

function updateProgressDashboard() {

  const progress =
    getProgressPercentage();

  overallProgressBar.style.width =
    progress + "%";

  overallProgressText.textContent =
    progress + "% Completed";

  totalXPElement.textContent =
    getEarnedXP();

  totalTradePointElement.textContent =
    getTradePoints();

  completedLessonsElement.textContent =
    getCompletedLessons();

  totalLessonsElement.textContent =
    getTotalLessons();

  completedModulesElement.textContent =
    roadmapData.filter(
      module => module.completed
    ).length;

  totalModulesElement.textContent =
    roadmapData.length;

}

/* =====================================================
   Render Module Progress
===================================================== */

function renderModuleProgress() {

  const container =
    document.getElementById("moduleProgressList");

  if (!container)
    return;

  container.innerHTML = "";

  roadmapData.forEach(module => {

    container.appendChild(

      createModuleProgressCard(module)

    );

  });

}

/* =====================================================
   Module Card
===================================================== */

function createModuleProgressCard(module) {

  const card =
    document.createElement("div");

  card.className =
    "module-progress-card";

  const completed =
    module.lessons.filter(
      lesson => lesson.completed
    ).length;

  const percent =
    Math.round(

      completed /
      module.lessons.length *
      100

    );

  card.innerHTML = `

        <h3>

            ${module.title}

        </h3>

        <div class="progress-track">

            <div
                class="progress-fill"
                style="width:${percent}%"
            ></div>

        </div>

        <p>

            ${completed} /
            ${module.lessons.length}
            Lessons Completed

        </p>

        <span class="module-percent">

            ${percent}%

        </span>

    `;

  return card;

}/* =====================================================
   Achievement System
===================================================== */

const achievements = [

  {
    id: 1,
    title: "First Step",
    description: "Complete your first lesson.",
    icon: "🚀",
    condition: () => getCompletedLessons() >= 1
  },

  {
    id: 2,
    title: "Learning Streak",
    description: "Complete 10 lessons.",
    icon: "🔥",
    condition: () => getCompletedLessons() >= 10
  },

  {
    id: 3,
    title: "Halfway There",
    description: "Reach 50% overall progress.",
    icon: "⭐",
    condition: () => getProgressPercentage() >= 50
  },

  {
    id: 4,
    title: "Forex Expert",
    description: "Complete all modules.",
    icon: "🏆",
    condition: () => roadmapData.every(
      module => module.completed
    )
  }

];

/* =====================================================
   Render Achievements
===================================================== */

function renderAchievements() {

  const container =
    document.getElementById(
      "achievementContainer"
    );

  if (!container)
    return;

  container.innerHTML = "";

  achievements.forEach(item => {

    const unlocked =
      item.condition();

    const card =
      document.createElement("div");

    card.className =
      unlocked
        ? "achievement-card unlocked"
        : "achievement-card locked";

    card.innerHTML = `

            <div class="achievement-icon">

                ${item.icon}

            </div>

            <h4>

                ${item.title}

            </h4>

            <p>

                ${item.description}

            </p>

            <span>

                ${unlocked
        ? "Unlocked"
        : "Locked"
      }

            </span>

        `;

    container.appendChild(card);

  });

}

/* =====================================================
   XP Level System
===================================================== */

function getCurrentLevel() {

  return Math.floor(
    getEarnedXP() / 250
  ) + 1;

}

function getXPForNextLevel() {

  return getCurrentLevel() * 250;

}

function updateLevelCard() {

  const level =
    document.getElementById(
      "playerLevel"
    );

  const xp =
    document.getElementById(
      "currentXP"
    );

  const next =
    document.getElementById(
      "nextLevelXP"
    );

  const levelBar =
    document.getElementById(
      "levelProgressBar"
    );

  if (!level)
    return;

  level.textContent =
    getCurrentLevel();

  xp.textContent =
    getEarnedXP();

  next.textContent =
    getXPForNextLevel();

  if (levelBar) {
    const currentXP = getEarnedXP();
    const currentLevel = getCurrentLevel();
    const xpNeeded = currentLevel * 250;
    const xpInCurrentLevel = currentXP % (currentLevel * 250);
    const xpForLevel = 250;
    const levelPercent = Math.round((xpInCurrentLevel / xpForLevel) * 100);
    levelBar.style.width = levelPercent + "%";
  }

}

/* =====================================================
   Daily Streak
===================================================== */

const STREAK_KEY =
  "trackmytrader-streak";

function updateDailyStreak() {

  const streakElement =
    document.getElementById(
      "dailyStreak"
    );

  if (!streakElement)
    return;

  const today =
    new Date()
      .toDateString();

  let streakData =
    JSON.parse(

      localStorage.getItem(
        STREAK_KEY
      )

    );

  if (!streakData) {

    streakData = {

      lastVisit: today,

      streak: 1

    };

  } else {

    if (
      streakData.lastVisit !==
      today
    ) {

      const yesterday =
        new Date();

      yesterday.setDate(
        yesterday.getDate() - 1
      );

      if (
        streakData.lastVisit ===
        yesterday.toDateString()
      ) {

        streakData.streak++;

      } else {

        streakData.streak = 1;

      }

      streakData.lastVisit =
        today;

    }

  }

  localStorage.setItem(

    STREAK_KEY,

    JSON.stringify(
      streakData
    )

  );

  streakElement.textContent =
    streakData.streak;

}

/* =====================================================
   Rank System
===================================================== */

function getPlayerRank() {

  const xp =
    getEarnedXP();

  if (xp < 250)
    return "Beginner";

  if (xp < 750)
    return "Novice";

  if (xp < 1500)
    return "Intermediate";

  if (xp < 2500)
    return "Advanced";

  if (xp < 4000)
    return "Professional";

  return "Master Trader";

}

function updateRank() {

  const rank =
    document.getElementById(
      "playerRank"
    );

  if (!rank)
    return;

  rank.textContent =
    getPlayerRank();

}/* =====================================================
   Weekly Activity
===================================================== */

function renderWeeklyActivity() {

  const bars =
    document.querySelectorAll(".week-bar");

  if (!bars.length)
    return;

  const completed =
    getCompletedLessons();

  bars.forEach((bar, index) => {

    const value = Math.min(
      100,
      Math.max(
        15,
        (completed * (index + 2)) % 100
      )
    );

    bar.style.height = value + "%";
    bar.title = value + "%";

  });

}

/* =====================================================
   Learning Goal
===================================================== */

function updateLearningGoal() {

  const goal =
    document.getElementById("goalProgress");

  const goalText =
    document.getElementById("goalText");

  if (!goal || !goalText)
    return;

  const completed =
    getCompletedLessons();

  const target = 40;

  const percent = Math.min(
    100,
    Math.round(
      (completed / target) * 100
    )
  );

  goal.style.width =
    percent + "%";

  goalText.textContent =
    `${completed} / ${target} Lessons`;

}

/* =====================================================
   Learning Analytics
===================================================== */

function updateAnalytics() {

  const completion =
    document.getElementById(
      "analyticsCompletion"
    );

  const remaining =
    document.getElementById(
      "analyticsRemaining"
    );

  const average =
    document.getElementById(
      "analyticsAverage"
    );

  if (
    !completion ||
    !remaining ||
    !average
  )
    return;

  const total =
    getTotalLessons();

  const done =
    getCompletedLessons();

  completion.textContent =
    done;

  remaining.textContent =
    total - done;

  average.textContent =
    getProgressPercentage() + "%";

}

/* =====================================================
   Refresh Entire Page
===================================================== */

function refreshProgressPage() {

  updateProgressDashboard();

  renderModuleProgress();

  renderAchievements();

  updateLevelCard();

  updateRank();

  updateDailyStreak();

  renderWeeklyActivity();

  updateLearningGoal();

  updateAnalytics();

}

/* =====================================================
   Export Progress
===================================================== */

function exportProgress() {

  const data = {

    xp:
      getEarnedXP(),

    tradePoints:
      getTradePoints(),

    progress:
      getProgressPercentage(),

    roadmap:
      roadmapData

  };

  const json =
    JSON.stringify(
      data,
      null,
      2
    );

  const blob =
    new Blob(
      [json],
      {
        type:
          "application/json"
      }
    );

  const url =
    URL.createObjectURL(
      blob
    );

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "trackmytrader-progress.json";

  link.click();

  URL.revokeObjectURL(url);

}

/* =====================================================
   Reset Progress
===================================================== */

function resetAllProgress() {

  if (
    !confirm(
      "Reset all learning progress?"
    )
  )
    return;

  resetRoadmap();

  localStorage.removeItem(
    STREAK_KEY
  );

  refreshProgressPage();

}

/* =====================================================
   Buttons
===================================================== */

const exportButton =
  document.getElementById(
    "exportProgress"
  );

if (exportButton) {

  exportButton.addEventListener(
    "click",
    exportProgress
  );

}

const resetButton =
  document.getElementById(
    "resetProgress"
  );

if (resetButton) {

  resetButton.addEventListener(
    "click",
    resetAllProgress
  );

}

const newQuoteButton =
  document.getElementById(
    "newProgressQuote"
  );

if (newQuoteButton) {

  newQuoteButton.addEventListener(
    "click",
    () => {

      const index = Math.floor(
        Math.random() *
          ALL_QUOTES.length
      );

      const quote =
        ALL_QUOTES[index];

      const el =
        document.getElementById(
          "progressQuote"
        );

      if (el && quote) {

        el.textContent =
          `"${quote.text}"`;

      }

    }
  );

}

/* =====================================================
   Auto Refresh
===================================================== */

setInterval(() => {

  refreshProgressPage();

}, 5000);

/* =====================================================
   Initialize
===================================================== */

window.addEventListener(
  "load",
  () => {

    refreshProgressPage();

  }
);