/* =====================================================
   TrackMyTrader
   motivation.js
   Part 1
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeMotivation();

});

/* =====================================================
   Storage Keys
===================================================== */

const MOTIVATION_STORAGE_KEY =
    "trackmytrader-motivation";

/* =====================================================
   Motivation Data
===================================================== */

const motivationQuotes = [

    {
        author: "Mark Douglas",
        quote:
            "The best traders think in probabilities."
    },

    {
        author: "Warren Buffett",
        quote:
            "Risk comes from not knowing what you're doing."
    },

    {
        author: "Paul Tudor Jones",
        quote:
            "The secret to trading is emotional discipline."
    },

    {
        author: "Jesse Livermore",
        quote:
            "The market is never wrong; opinions often are."
    },

    {
        author: "George Soros",
        quote:
            "It's not whether you're right or wrong, but how much you make when you're right."
    },

    {
        author: "Unknown",
        quote:
            "Protect your capital before chasing profits."
    },

    {
        author: "Unknown",
        quote:
            "Small consistent gains beat occasional big wins."
    },

    {
        author: "Unknown",
        quote:
            "Discipline creates successful traders."
    },

    {
        author: "Unknown",
        quote:
            "Trade your strategy, not your emotions."
    },

    {
        author: "Unknown",
        quote:
            "Patience is also a trading position."
    }

];

/* =====================================================
   Daily Challenges
===================================================== */

const dailyChallenges = [

    "Complete one roadmap lesson.",

    "Read one trading article.",

    "Review yesterday's notes.",

    "Practice risk management.",

    "Analyze one Forex chart.",

    "Watch one educational video.",

    "Complete one quiz.",

    "Write your trading journal."

];

/* =====================================================
   Initialize
===================================================== */

function initializeMotivation() {

    loadDailyQuote();

    loadDailyChallenge();

    updateMotivationStats();

}/* =====================================================
   Daily Quote
===================================================== */

function loadDailyQuote() {

    const quoteElement =
        document.getElementById(
            "dailyQuote"
        );

    const authorElement =
        document.getElementById(
            "quoteAuthor"
        );

    if (
        !quoteElement ||
        !authorElement
    )
        return;

    const today =
        new Date()
            .toDateString();

    let data =
        JSON.parse(

            localStorage.getItem(
                MOTIVATION_STORAGE_KEY
            )

        );

    if (

        !data ||

        data.date !== today

    ) {

        const random =

            Math.floor(

                Math.random() *

                motivationQuotes.length

            );

        data = {

            date: today,

            index: random

        };

        localStorage.setItem(

            MOTIVATION_STORAGE_KEY,

            JSON.stringify(data)

        );

    }

    const quote =
        motivationQuotes[
        data.index
        ];

    quoteElement.textContent =
        `"${quote.quote}"`;

    authorElement.textContent =
        quote.author;

}/* =====================================================
   Daily Challenge
===================================================== */

function loadDailyChallenge() {

    const challenge =
        document.getElementById(
            "dailyChallenge"
        );

    if (!challenge)
        return;

    const day =
        new Date().getDate();

    challenge.textContent =

        dailyChallenges[
        day %

        dailyChallenges.length

        ];

}/* =====================================================
   Trading Psychology Tips
===================================================== */

const psychologyTips = [

    "Follow your trading plan every time.",

    "Never risk money you cannot afford to lose.",

    "Accept losses as part of trading.",

    "Patience often produces better entries.",

    "Avoid revenge trading after a loss.",

    "Protect capital before seeking profits.",

    "Consistency beats intensity.",

    "Focus on process instead of outcome.",

    "Trade only when your setup appears.",

    "Confidence comes from preparation."

];

/* =====================================================
   Trading Psychology
===================================================== */

function loadPsychologyTip() {

    const element =
        document.getElementById(
            "psychologyTip"
        );

    if (!element)
        return;

    const day =
        new Date().getDate();

    element.textContent =

        psychologyTips[
        day %

        psychologyTips.length

        ];

}

/* =====================================================
   Streak Motivation
===================================================== */

function updateStreakMotivation() {

    const element =
        document.getElementById(
            "streakMotivation"
        );

    if (!element)
        return;

    const streakData =
        JSON.parse(

            localStorage.getItem(
                "trackmytrader-streak"
            )

        );

    const streak =
        streakData
            ? streakData.streak
            : 1;

    if (streak >= 30) {

        element.textContent =
            "👑 Outstanding! You're building elite trading habits.";

    }

    else if (streak >= 14) {

        element.textContent =
            "🔥 Amazing consistency! Keep the momentum.";

    }

    else if (streak >= 7) {

        element.textContent =
            "💪 One full week! Great discipline.";

    }

    else if (streak >= 3) {

        element.textContent =
            "🚀 You're building a strong routine.";

    }

    else {

        element.textContent =
            "🌱 Every expert started with Day 1.";

    }

}

/* =====================================================
   Milestone Celebration
===================================================== */

function celebrateMilestones() {

    const progress =
        getProgressPercentage();

    if (progress === 25) {

        showMotivationToast(

            "🎉 Milestone",

            "25% of your roadmap completed!"

        );

    }

    if (progress === 50) {

        showMotivationToast(

            "🏆 Halfway There",

            "You've reached 50% completion."

        );

    }

    if (progress === 75) {

        showMotivationToast(

            "⭐ Excellent",

            "75% of your learning journey is complete."

        );

    }

    if (progress === 100) {

        showMotivationToast(

            "👑 Congratulations",

            "You've completed the entire roadmap!"

        );

    }

}

/* =====================================================
   Random Inspiration
===================================================== */

function randomQuote() {

    const quote =
        document.getElementById(
            "dailyQuote"
        );

    const author =
        document.getElementById(
            "quoteAuthor"
        );

    if (
        !quote ||
        !author
    )
        return;

    const random =
        Math.floor(

            Math.random() *

            motivationQuotes.length

        );

    quote.textContent =
        `"${motivationQuotes[random].quote}"`;

    author.textContent =
        motivationQuotes[random].author;

}

const inspirationButton =
    document.getElementById(
        "newQuoteButton"
    );

if (inspirationButton) {

    inspirationButton.addEventListener(

        "click",

        randomQuote

    );

}

const motivationButton =
    document.getElementById(
        "newMotivationQuote"
    );

if (motivationButton) {

    motivationButton.addEventListener(

        "click",

        randomQuote

    );

}

const logButton =
    document.getElementById(
        "logPositiveAction"
    );

if (logButton) {

    logButton.addEventListener(

        "click",

        () => {

            if (typeof window.showToast === "function") {

                window.showToast(
                    "Logged",
                    "Positive action recorded.",
                    "success"
                );

            }

        }

    );

}

const resetButton =
    document.getElementById(
        "resetMindset"
    );

if (resetButton) {

    resetButton.addEventListener(

        "click",

        () => {

            if (
                confirm(
                    "Reset today's mindset tracker?"
                )
            ) {

                if (typeof window.showToast === "function") {

                    window.showToast(
                        "Reset",
                        "Mindset tracker cleared.",
                        "success"
                    );

                }

            }

        }

    );

}/* =====================================================
   Motivation Toast System
===================================================== */

function showMotivationToast(title, message) {

    const toast = document.createElement("div");

    toast.className = "motivation-toast";

    toast.innerHTML = `
        <strong>${title}</strong>
        <p>${message}</p>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3500);

}

/* =====================================================
   Motivation Statistics
===================================================== */

function updateMotivationStats() {

    const statElement =
        document.getElementById("motivationStats");

    if (!statElement) return;

    const data = JSON.parse(
        localStorage.getItem(MOTIVATION_STORAGE_KEY)
    );

    const totalQuotes = motivationQuotes.length;

    const viewed = data ? 1 : 0;

    statElement.textContent =
        `Quotes active today: ${viewed}/${totalQuotes}`;
}

/* =====================================================
   Weekly Motivation Tracker
===================================================== */

function getWeeklyMotivation() {

    const key = "trackmytrader-weekly-motivation";

    let data = JSON.parse(localStorage.getItem(key));

    const today = new Date().getDate();

    if (!data || data.day !== today) {

        data = {
            day: today,
            count: Math.floor(Math.random() * 7) + 1
        };

        localStorage.setItem(key, JSON.stringify(data));
    }

    return data.count;
}

/* =====================================================
   Auto Refresh System
===================================================== */

function startMotivationAutoRefresh() {

    setInterval(() => {

        loadDailyQuote();
        loadDailyChallenge();
        loadPsychologyTip();
        updateStreakMotivation();
        updateMotivationStats();

    }, 60000); // refresh every 1 minute
}

/* =====================================================
   Final Initialization
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeMotivation();

    loadPsychologyTip();

    updateStreakMotivation();

    celebrateMilestones();

    startMotivationAutoRefresh();

});