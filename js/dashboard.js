/* =====================================================
   TrackMyTrader
   dashboard.js
   Part 1
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeDashboard();

});

let welcomeText;
let progressCircle;
let progressPercent;

let xpCard;
let tradePointCard;

let streakCard;
let rankCard;

let dailyGoalCard;

/* =====================================================
   Initialize
===================================================== */

function initializeDashboard() {

    welcomeText =
        document.getElementById("welcomeMessage");

    progressCircle =
        document.getElementById("dashboardProgress");

    progressPercent =
        document.getElementById("dashboardProgressText");

    xpCard =
        document.getElementById("dashboardXP");

    tradePointCard =
        document.getElementById("dashboardTradePoints");

    streakCard =
        document.getElementById("dashboardStreak");

    rankCard =
        document.getElementById("dashboardRank");

    dailyGoalCard =
        document.getElementById("dashboardDailyGoal");

    updateGreeting();

    updateDashboard();

    renderUpcomingLessons();

    renderRecentAchievements();

    renderMotivation();

}

/* =====================================================
   Greeting
===================================================== */

function updateGreeting() {

    if (!welcomeText)
        return;

    const hour =
        new Date().getHours();

    let greeting =
        "Welcome";

    if (hour < 12)
        greeting = "Good Morning ☀️";

    else if (hour < 18)
        greeting = "Good Afternoon 🌤️";

    else
        greeting = "Good Evening 🌙";

    welcomeText.textContent =
        greeting;

}

/* =====================================================
   Dashboard Statistics
===================================================== */

function updateDashboard() {

    const progress =
        getProgressPercentage();

    if (progressCircle)
        progressCircle.style.width =
            progress + "%";

    if (progressPercent)
        progressPercent.textContent =
            progress + "%";

    if (xpCard)
        xpCard.textContent =
            getEarnedXP();

    if (tradePointCard)
        tradePointCard.textContent =
            getTradePoints();

    if (rankCard)
        rankCard.textContent =
            getPlayerRank();

    updateDashboardStreak();

    updateDailyGoal();

    updateDashboardLevelProgress();

}

/* =====================================================
   Daily Goal
===================================================== */

function updateDailyGoal() {

    if (!dailyGoalCard)
        return;

    const completed =
        getCompletedLessons();

    const target = 3;

    const percent =
        Math.min(
            100,
            Math.round(
                (completed / target) * 100
            )
        );

    dailyGoalCard.textContent =
        `${completed}/${target} Lessons`;

    const bar =
        document.getElementById(
            "dailyGoalBar"
        );

    if (bar)
        bar.style.width =
            percent + "%";

}

/* =====================================================
    Dashboard Level Progress
===================================================== */

function updateDashboardLevelProgress() {

    const levelBar =
        document.getElementById(
            "levelProgressBar"
        );

    if (!levelBar)
        return;

    const currentXP = getEarnedXP();
    const currentLevel = getCurrentLevel();
    const xpInCurrentLevel = currentXP % (currentLevel * 250);
    const xpForLevel = 250;
    const levelPercent = Math.round((xpInCurrentLevel / xpForLevel) * 100);
    levelBar.style.width = levelPercent + "%";

}

function getCurrentLevel() {

    return Math.floor(
        getEarnedXP() / 250
    ) + 1;

}

/* =====================================================
   Dashboard Streak
===================================================== */

function updateDashboardStreak() {

    if (!streakCard)
        return;

    const streakData =
        JSON.parse(

            localStorage.getItem(
                "trackmytrader-streak"
            )

        );

    streakCard.textContent =

        streakData
            ? streakData.streak
            : 1;

}/* =====================================================
   Upcoming Lessons
===================================================== */

function renderUpcomingLessons() {

    const container =
        document.getElementById(
            "upcomingLessons"
        );

    if (!container)
        return;

    container.innerHTML = "";

    const lessons = [];

    roadmapData.forEach(module => {

        module.lessons.forEach(lesson => {

            if (!lesson.completed) {

                lessons.push({

                    module: module.title,

                    lesson

                });

            }

        });

    });

    lessons
        .slice(0, 5)
        .forEach(item => {

            const card =
                document.createElement("div");

            card.className =
                "upcoming-card";

            card.innerHTML = `

                <h4>

                    ${item.lesson.title}

                </h4>

                <p>

                    ${item.module}

                </p>

                <span>

                    ${item.lesson.duration}

                </span>

            `;

            container.appendChild(card);

        });

}

/* =====================================================
   Recent Achievements
===================================================== */

function renderRecentAchievements() {

    const container =
        document.getElementById(
            "recentAchievements"
        );

    if (!container)
        return;

    container.innerHTML = "";

    achievements.forEach(item => {

        if (!item.condition())
            return;

        const card =
            document.createElement("div");

        card.className =
            "achievement-item";

        card.innerHTML = `

            <div class="achievement-icon">

                ${item.icon}

            </div>

            <div>

                <h4>

                    ${item.title}

                </h4>

                <p>

                    ${item.description}

                </p>

            </div>

        `;

        container.appendChild(card);

    });

}

/* =====================================================
   Recent Activity
===================================================== */

function renderRecentActivity() {

    const container =
        document.getElementById(
            "recentActivity"
        );

    if (!container)
        return;

    container.innerHTML = "";

    roadmapData.forEach(module => {

        module.lessons.forEach(lesson => {

            if (!lesson.completed)
                return;

            const activity =
                document.createElement("div");

            activity.className =
                "activity-item";

            activity.innerHTML = `

                <strong>

                    ✅ ${lesson.title}

                </strong>

                <small>

                    ${module.title}

                </small>

            `;

            container.appendChild(activity);

        });

    });

}

/* =====================================================
   Motivation Quotes
===================================================== */

const motivationQuotes = [

    "Small progress every day leads to big success.",

    "Discipline beats motivation.",

    "Trade your plan, not your emotions.",

    "Risk management is your greatest strategy.",

    "Every expert was once a beginner.",

    "Consistency creates profitable traders.",

    "The market rewards patience.",

    "Knowledge compounds like interest."

];

function renderMotivation() {

    const element =
        document.getElementById(
            "motivationQuote"
        );

    if (!element)
        return;

    const random = Math.floor(

        Math.random() *
        motivationQuotes.length

    );

    element.textContent =
        motivationQuotes[random];

}

/* =====================================================
   Quick Actions
===================================================== */

function initializeQuickActions() {

    const roadmapButton =
        document.getElementById(
            "quickRoadmap"
        );

    const resourcesButton =
        document.getElementById(
            "quickResources"
        );

    const progressButton =
        document.getElementById(
            "quickProgress"
        );

    if (roadmapButton) {

        roadmapButton.addEventListener(
            "click",
            () => {

                window.location.href =
                    "roadmap.html";

            }
        );

    }

    if (resourcesButton) {

        resourcesButton.addEventListener(
            "click",
            () => {

                window.location.href =
                    "resources.html";

            }
        );

    }

    if (progressButton) {

        progressButton.addEventListener(
            "click",
            () => {

                window.location.href =
                    "progress.html";

            }
        );

    }

}/* =====================================================
   Notification Center
===================================================== */

function renderNotifications() {

    const container =
        document.getElementById(
            "dashboardNotifications"
        );

    if (!container)
        return;

    container.innerHTML = "";

    const notifications = [];

    if (getCompletedLessons() === 0) {

        notifications.push({
            icon: "📘",
            message: "Start your first lesson today!"
        });

    }

    if (getProgressPercentage() >= 50) {

        notifications.push({
            icon: "🎉",
            message: "You're over halfway through the roadmap!"
        });

    }

    if (getTradePoints() >= 100) {

        notifications.push({
            icon: "🏆",
            message: "You've earned over 100 TradePoints!"
        });

    }

    if (notifications.length === 0) {

        notifications.push({
            icon: "💡",
            message: "Keep learning every day to unlock achievements."
        });

    }

    notifications.forEach(notification => {

        const item =
            document.createElement("div");

        item.className =
            "notification-item";

        item.innerHTML = `

            <span class="notification-icon">

                ${notification.icon}

            </span>

            <p>

                ${notification.message}

            </p>

        `;

        container.appendChild(item);

    });

}

/* =====================================================
   Weekly Summary
===================================================== */

function updateWeeklySummary() {

    const lessons =
        document.getElementById(
            "weeklyLessons"
        );

    const xp =
        document.getElementById(
            "weeklyXP"
        );

    const completion =
        document.getElementById(
            "weeklyCompletion"
        );

    if (lessons)
        lessons.textContent =
            getCompletedLessons();

    if (xp)
        xp.textContent =
            getEarnedXP();

    if (completion)
        completion.textContent =
            getProgressPercentage() + "%";

}

/* =====================================================
   Live Date & Time
===================================================== */

function updateClock() {

    const clock =
        document.getElementById(
            "dashboardClock"
        );

    if (!clock)
        return;

    const now = new Date();

    clock.textContent =
        now.toLocaleString();

}

setInterval(
    updateClock,
    1000
);

/* =====================================================
   Welcome Toast
===================================================== */

function showWelcomeToast() {

    if (
        sessionStorage.getItem(
            "dashboard-toast"
        )
    )
        return;

    const toast =
        document.createElement("div");

    toast.className =
        "toast success";

    toast.innerHTML = `

        <div class="toast-content">

            <h4>

                👋 Welcome Back!

            </h4>

            <p>

                Ready for today's trading lesson?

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

    }, 3500);

    sessionStorage.setItem(
        "dashboard-toast",
        "shown"
    );

}

/* =====================================================
   Refresh Dashboard
===================================================== */

function refreshDashboard() {

    updateGreeting();

    updateDashboard();

    renderUpcomingLessons();

    renderRecentAchievements();

    renderRecentActivity();

    renderNotifications();

    updateWeeklySummary();

    renderMotivation();

}

/* =====================================================
   Auto Refresh
===================================================== */

setInterval(() => {

    refreshDashboard();

}, 10000);

/* =====================================================
   Dashboard Buttons
   ===================================================== */

function initializeDashboardButtons() {

  const newQuoteBtn =
    document.getElementById(
      "newQuoteBtn"
    );

  if (newQuoteBtn) {

    newQuoteBtn.addEventListener(
      "click",
      renderMotivation
    );

  }

  const logoutBtn =
    document.getElementById(
      "logoutBtn"
    );

  if (logoutBtn) {

    logoutBtn.addEventListener(
      "click",
      logout
    );

  }

  const confirmLogout =
    document.getElementById(
      "confirmLogout"
    );

  if (confirmLogout) {

    confirmLogout.addEventListener(
      "click",
      () => {

        if (typeof closeModal === "function") {

          closeModal("logoutModal");

        }

        logout();

      }
    );

  }

  const cancelLogout =
    document.getElementById(
      "cancelLogout"
    );

  if (cancelLogout) {

    cancelLogout.addEventListener(
      "click",
      () => {

        if (typeof closeModal === "function") {

          closeModal("logoutModal");

        }

      }
    );

  }

}

/* =====================================================
   Final Initialization
   ===================================================== */

window.addEventListener(
    "load",
    () => {

        refreshDashboard();

        initializeQuickActions();

        updateClock();

        showWelcomeToast();

        initializeDashboardButtons();

    }
);