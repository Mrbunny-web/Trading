/* =====================================================
   TrackMyTrader
   rewards.js
   Part 1
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeRewards();

});

/* =====================================================
   Storage Keys
===================================================== */

const REWARD_STORAGE_KEY =
    "trackmytrader-rewards";

/* =====================================================
   Reward Data
===================================================== */

let rewardState = {

    totalXP: 0,

    totalTradePoints: 0,

    currentLevel: 1,

    streak: 1,

    dailyRewardClaimed: false,

    badges: [],

    history: []

};

/* =====================================================
   Badge Collection
===================================================== */

const badgeCollection = [

    {

        id: "first-lesson",

        title: "First Lesson",

        icon: "🎓",

        description:
            "Complete your first lesson."

    },

    {

        id: "ten-lessons",

        title: "Learning Hero",

        icon: "📘",

        description:
            "Complete 10 lessons."

    },

    {

        id: "first-module",

        title: "Module Master",

        icon: "🏆",

        description:
            "Finish your first module."

    },

    {

        id: "hundred-xp",

        title: "XP Hunter",

        icon: "⭐",

        description:
            "Earn 100 XP."

    },

    {

        id: "five-day-streak",

        title: "Consistency",

        icon: "🔥",

        description:
            "Maintain a 5-day streak."

    },

    {

        id: "master-trader",

        title: "Master Trader",

        icon: "👑",

        description:
            "Complete the full roadmap."

    }

];

/* =====================================================
   Initialize
===================================================== */

function initializeRewards() {

    loadRewards();

    synchronizeRewards();

    renderRewardCards();

    renderBadges();

    renderRewardHistory();

}

/* =====================================================
   Synchronize
===================================================== */

function synchronizeRewards() {

    rewardState.totalXP =
        getEarnedXP();

    rewardState.totalTradePoints =
        getTradePoints();

    rewardState.currentLevel =
        getCurrentLevel();

    saveRewards();

}

/* =====================================================
   Dashboard Cards
===================================================== */

function renderRewardCards() {

    const xp =
        document.getElementById(
            "rewardXP"
        );

    const tp =
        document.getElementById(
            "rewardTradePoints"
        );

    const level =
        document.getElementById(
            "rewardLevel"
        );

    const streak =
        document.getElementById(
            "rewardStreak"
        );

    if (xp)
        xp.textContent =
            rewardState.totalXP;

    if (tp)
        tp.textContent =
            rewardState.totalTradePoints;

    if (level)
        level.textContent =
            rewardState.currentLevel;

    if (streak)
        streak.textContent =
            rewardState.streak;

}/* =====================================================
   Badge Unlocking
===================================================== */

function checkBadges() {

    unlockBadge(
        "first-lesson",
        getCompletedLessons() >= 1
    );

    unlockBadge(
        "ten-lessons",
        getCompletedLessons() >= 10
    );

    unlockBadge(
        "first-module",
        roadmapData.some(
            module => module.completed
        )
    );

    unlockBadge(
        "hundred-xp",
        getEarnedXP() >= 100
    );

    unlockBadge(
        "five-day-streak",
        rewardState.streak >= 5
    );

    unlockBadge(
        "master-trader",
        roadmapData.every(
            module => module.completed
        )
    );

}

function unlockBadge(id, condition) {

    if (!condition)
        return;

    if (
        rewardState.badges.includes(id)
    )
        return;

    rewardState.badges.push(id);

    const badge =
        badgeCollection.find(
            item => item.id === id
        );

    if (!badge)
        return;

    rewardState.history.unshift({

        type: "badge",

        title: badge.title,

        icon: badge.icon,

        date:
            new Date().toLocaleDateString()

    });

    showRewardToast(

        "🏆 Badge Unlocked",

        badge.title

    );

    saveRewards();

    renderBadges();

    renderRewardHistory();

}

/* =====================================================
   Daily Reward
===================================================== */

function claimDailyReward() {

    if (
        rewardState.dailyRewardClaimed
    ) {

        showRewardToast(

            "Already Claimed",

            "Come back tomorrow."

        );

        return;

    }

    rewardState.totalXP += 25;

    rewardState.totalTradePoints += 10;

    rewardState.dailyRewardClaimed = true;

    rewardState.history.unshift({

        type: "daily",

        title: "Daily Reward",

        icon: "🎁",

        date:
            new Date().toLocaleDateString()

    });

    saveRewards();

    renderRewardCards();

    renderRewardHistory();

    showRewardToast(

        "🎁 Daily Reward",

        "+25 XP • +10 TP"

    );

}

/* =====================================================
   Reward History
===================================================== */

function renderRewardHistory() {

    const container =
        document.getElementById(
            "rewardHistory"
        );

    if (!container)
        return;

    container.innerHTML = "";

    rewardState.history
        .slice(0, 20)
        .forEach(item => {

            const card =
                document.createElement("div");

            card.className =
                "reward-history-item";

            card.innerHTML = `

                <span>

                    ${item.icon}

                </span>

                <div>

                    <h4>

                        ${item.title}

                    </h4>

                    <small>

                        ${item.date}

                    </small>

                </div>

            `;

            container.appendChild(card);

        });

}

/* =====================================================
   Badge Grid
===================================================== */

function renderBadges() {

    const container =
        document.getElementById(
            "badgeGrid"
        );

    if (!container)
        return;

    container.innerHTML = "";

    badgeCollection.forEach(badge => {

        const unlocked =
            rewardState.badges.includes(
                badge.id
            );

        const card =
            document.createElement("div");

        card.className =

            unlocked

                ? "badge-card unlocked"

                : "badge-card locked";

        card.innerHTML = `

            <div class="badge-icon">

                ${badge.icon}

            </div>

            <h4>

                ${badge.title}

            </h4>

            <p>

                ${badge.description}

            </p>

        `;

        container.appendChild(card);

    });

}/* =====================================================
   Reward Toast
===================================================== */

function showRewardToast(
    title,
    message
) {

    const toast =
        document.createElement("div");

    toast.className =
        "toast success";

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
   Streak Rewards
===================================================== */

function checkStreakReward() {

    const rewards = {

        5: {
            xp: 50,
            tp: 20
        },

        10: {
            xp: 100,
            tp: 40
        },

        20: {
            xp: 250,
            tp: 75
        },

        30: {
            xp: 500,
            tp: 150
        }

    };

    const reward =
        rewards[
        rewardState.streak
        ];

    if (!reward)
        return;

    rewardState.totalXP +=
        reward.xp;

    rewardState.totalTradePoints +=
        reward.tp;

    rewardState.history.unshift({

        type: "streak",

        title:
            `${rewardState.streak} Day Streak`,

        icon: "🔥",

        date:
            new Date()
                .toLocaleDateString()

    });

    saveRewards();

    renderRewardCards();

    renderRewardHistory();

    showRewardToast(

        "🔥 Streak Reward",

        `+${reward.xp} XP • +${reward.tp} TP`

    );

}

/* =====================================================
   Reward Statistics
===================================================== */

function updateRewardStatistics() {

    const badgeCount =
        document.getElementById(
            "badgeCount"
        );

    const historyCount =
        document.getElementById(
            "historyCount"
        );

    const unlockedPercent =
        document.getElementById(
            "badgeProgress"
        );

    if (badgeCount) {

        badgeCount.textContent =
            rewardState.badges.length;

    }

    if (historyCount) {

        historyCount.textContent =
            rewardState.history.length;

    }

    if (unlockedPercent) {

        const percent =
            Math.round(

                rewardState.badges.length /

                badgeCollection.length *

                100

            );

        unlockedPercent.textContent =
            percent + "%";

    }

}

/* =====================================================
   Save Rewards
===================================================== */

function saveRewards() {

    localStorage.setItem(

        REWARD_STORAGE_KEY,

        JSON.stringify(
            rewardState
        )

    );

}

/* =====================================================
   Load Rewards
===================================================== */

function loadRewards() {

    const saved =
        localStorage.getItem(
            REWARD_STORAGE_KEY
        );

    if (!saved)
        return;

    try {

        rewardState = {

            ...rewardState,

            ...JSON.parse(saved)

        };

    }

    catch (error) {

        console.error(

            "Reward data could not be loaded.",

            error

        );

    }

}

/* =====================================================
   Reset Rewards
===================================================== */

function resetRewards() {

    if (

        !confirm(

            "Reset all rewards?"

        )

    )

        return;

    rewardState = {

        totalXP: 0,

        totalTradePoints: 0,

        currentLevel: 1,

        streak: 1,

        dailyRewardClaimed: false,

        badges: [],

        history: []

    };

    saveRewards();

    renderRewardCards();

    renderBadges();

    renderRewardHistory();

    updateRewardStatistics();

    showRewardToast(

        "Rewards Reset",

        "All rewards have been cleared."

    );

}

/* =====================================================
   Button Events
===================================================== */

const dailyRewardButton =
    document.getElementById(
        "claimDailyReward"
    );

if (dailyRewardButton) {

    dailyRewardButton.addEventListener(

        "click",

        claimDailyReward

    );

}

const resetRewardButton =
    document.getElementById(
        "resetRewards"
    );

if (resetRewardButton) {

    resetRewardButton.addEventListener(

        "click",

        resetRewards

    );

}

const spinButton =
    document.getElementById(
        "spinRewardBtn"
    );

if (spinButton) {

    spinButton.addEventListener(

        "click",

        () => {

            const points = Math.floor(
                Math.random() * 50
            ) + 10;

            const el =
                document.getElementById(
                    "spinResult"
                );

            if (el) {

                el.textContent =
                    `You earned ${points} TP!`;

            }

            rewardState.totalTradePoints +=
                points;

            rewardState.history.unshift({

                type: "spin",

                title: "Daily Spin",

                icon: "🎯",

                date:
                    new Date()
                        .toLocaleDateString()

            });

            saveRewards();

            renderRewardCards();

            renderRewardHistory();

            if (typeof window.showToast === "function") {

                window.showToast(
                    "Reward Spin",
                    `+${points} TP`,
                    "success"
                );

            }

        }

    );

}

/* =====================================================
   Auto Refresh
===================================================== */

setInterval(() => {

    synchronizeRewards();

    checkBadges();

    updateRewardStatistics();

}, 5000);

/* =====================================================
   Initialize
===================================================== */

window.addEventListener(

    "load",

    () => {

        synchronizeRewards();

        checkBadges();

        updateRewardStatistics();

        renderRewardCards();

        renderBadges();

        renderRewardHistory();

    }

);