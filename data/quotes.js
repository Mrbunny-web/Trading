/* =====================================================
   TrackMyTrader
   data/quotes.js
   Pure Data File (NO LOGIC)
===================================================== */

/* =====================================================
   CORE MOTIVATION QUOTES
===================================================== */

const MOTIVATION_QUOTES = [

    {
        id: 1,
        author: "Mark Douglas",
        text: "The best traders think in probabilities.",
        category: "Psychology"
    },

    {
        id: 2,
        author: "Warren Buffett",
        text: "Risk comes from not knowing what you're doing.",
        category: "Risk"
    },

    {
        id: 3,
        author: "Paul Tudor Jones",
        text: "The secret to trading is emotional discipline.",
        category: "Discipline"
    },

    {
        id: 4,
        author: "Jesse Livermore",
        text: "The market is never wrong; opinions often are.",
        category: "Mindset"
    },

    {
        id: 5,
        author: "George Soros",
        text: "It's not whether you're right or wrong, but how much you make when you're right.",
        category: "Strategy"
    },

    {
        id: 6,
        author: "Unknown",
        text: "Protect your capital before chasing profits.",
        category: "Risk"
    },

    {
        id: 7,
        author: "Unknown",
        text: "Small consistent gains beat occasional big wins.",
        category: "Consistency"
    },

    {
        id: 8,
        author: "Unknown",
        text: "Discipline creates successful traders.",
        category: "Discipline"
    },

    {
        id: 9,
        author: "Unknown",
        text: "Trade your strategy, not your emotions.",
        category: "Psychology"
    },

    {
        id: 10,
        author: "Unknown",
        text: "Patience is also a trading position.",
        category: "Patience"
    }

];/* =====================================================
   TRADING PSYCHOLOGY QUOTES
===================================================== */

const PSYCHOLOGY_QUOTES = [

    {
        id: 11,
        author: "Van Tharp",
        text: "Your system is not as important as your ability to follow it.",
        category: "Psychology"
    },

    {
        id: 12,
        author: "Alexander Elder",
        text: "The goal of a successful trader is to make the best trades.",
        category: "Focus"
    },

    {
        id: 13,
        author: "Unknown",
        text: "Emotional control is more important than technical knowledge.",
        category: "Discipline"
    },

    {
        id: 14,
        author: "Unknown",
        text: "Losses are tuition fees for learning the market.",
        category: "Growth"
    },

    {
        id: 15,
        author: "Unknown",
        text: "If you cannot control yourself, you cannot control the market.",
        category: "Psychology"
    }

];

/* =====================================================
   SUCCESS MINDSET QUOTES
===================================================== */

const SUCCESS_QUOTES = [

    {
        id: 16,
        author: "Unknown",
        text: "Consistency is the real edge in trading.",
        category: "Success"
    },

    {
        id: 17,
        author: "Unknown",
        text: "Every expert was once a beginner.",
        category: "Growth"
    },

    {
        id: 18,
        author: "Unknown",
        text: "Focus on process, not profit.",
        category: "Process"
    },

    {
        id: 19,
        author: "Unknown",
        text: "You don't need more trades, you need better trades.",
        category: "Strategy"
    },

    {
        id: 20,
        author: "Unknown",
        text: "Winning starts with discipline, not prediction.",
        category: "Discipline"
    }

];/* =====================================================
   COMBINED EXPORT ARRAYS
===================================================== */

const ALL_QUOTES = [
    ...MOTIVATION_QUOTES,
    ...PSYCHOLOGY_QUOTES,
    ...SUCCESS_QUOTES
];

/* =====================================================
   QUOTE CATEGORIES MAP
===================================================== */

const QUOTE_CATEGORIES = {

    Psychology: 0,
    Discipline: 0,
    Risk: 0,
    Strategy: 0,
    Mindset: 0,
    Patience: 0,
    Growth: 0,
    Success: 0,
    Consistency: 0,
    Focus: 0,
    Process: 0

};

/* =====================================================
   FEATURED QUOTES (For homepage highlight)
===================================================== */

const FEATURED_QUOTES = [

    1, 3, 6, 8, 14, 18
];

/* =====================================================
   EXPORT (Node / module support)
===================================================== */

if (typeof module !== "undefined") {

    module.exports = {
        MOTIVATION_QUOTES,
        PSYCHOLOGY_QUOTES,
        SUCCESS_QUOTES,
        ALL_QUOTES,
        QUOTE_CATEGORIES,
        FEATURED_QUOTES
    };

}