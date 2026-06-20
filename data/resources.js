/* =====================================================
   TrackMyTrader
   data/resources.js
   COMPLETE YOUTUBE RESOURCES LIBRARY
===================================================== */

/* =====================================================
   RESOURCES DATABASE WITH YOUTUBE VIDEOS
===================================================== */

const RESOURCES_DATA = [

    /* ========================= BEGINNER RESOURCES ========================= */

    {
        id: 1.1,
        title: "What is Forex Trading? Complete Beginner Guide",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=1F4CPQO4N98",
        tags: ["forex", "basics", "tutorial", "youtube"],
        description: "Complete beginner guide to Forex trading - understand currency pairs, trading basics, and how to start. (1.2M+ views)",
        author: "Rayner Teo",
        views: 1200000,
        rating: 4.8
    },

    {
        id: 1.2,
        title: "How to Start Forex Trading as a Complete Beginner",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=S0sMsQZJ2FA",
        tags: ["forex", "start", "tutorial", "youtube"],
        description: "Step-by-step guide to starting your Forex trading journey from zero experience. (730K+ views)",
        author: "Urban Forex",
        views: 730000,
        rating: 4.7
    },

    {
        id: 2.1,
        title: "PIPS, LOTS & LEVERAGE Explained - Forex Trading For Beginners",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=zJgQqGAV3a4",
        tags: ["pips", "lots", "leverage", "youtube", "tutorial"],
        description: "Learn exactly what pips, lots, and leverage are in Forex trading with clear examples. (850K+ views)",
        author: "Trading 212",
        views: 850000,
        rating: 4.7
    },

    {
        id: 2.2,
        title: "Forex Position Sizing - How to Calculate Lots for Your Account",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=gIJzE0cOzR0",
        tags: ["pips", "lots", "position sizing", "youtube"],
        description: "Master position sizing and lot calculations to protect your account. (620K+ views)",
        author: "Urban Forex",
        views: 620000,
        rating: 4.6
    },

    {
        id: 3.1,
        title: "Forex Trading Terminology - Complete Glossary for Beginners",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=lWqxbUqnJQw",
        tags: ["glossary", "terms", "basics", "youtube"],
        description: "Learn all essential Forex trading terms and terminology explained simply. (950K+ views)",
        author: "School of Pips",
        views: 950000,
        rating: 4.8
    },

    {
        id: 3.2,
        title: "Major Currency Pairs - Which Ones to Trade",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=EHqVzKaVDXo",
        tags: ["currency pairs", "major pairs", "youtube"],
        description: "Understand the major currency pairs and which ones are best for beginners to trade. (680K+ views)",
        author: "Trading 212",
        views: 680000,
        rating: 4.6
    },

    {
        id: 3.3,
        title: "Forex Trading Sessions - When to Trade",
        category: "Beginner",
        type: "Video",
        level: "Beginner",
        url: "https://www.youtube.com/watch?v=R1fXzTSN3FU",
        tags: ["sessions", "timing", "market hours", "youtube"],
        description: "Learn about the four Forex trading sessions and the best times to trade for maximum volatility. (590K+ views)",
        author: "Urban Forex",
        views: 590000,
        rating: 4.5
    },

    /* ========================= INTERMEDIATE RESOURCES ========================= */

    {
        id: 4.1,
        title: "Risk Management In Forex Trading - Complete Guide",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=H1mGYPZVd3E",
        tags: ["risk", "capital", "stoploss", "youtube", "professional"],
        description: "Master professional risk management to protect your capital. Learn position sizing, stop loss placement, and risk/reward ratios. (2.1M+ views)",
        author: "Rayner Teo",
        views: 2100000,
        rating: 4.9
    },

    {
        id: 4.2,
        title: "The 2% Risk Rule in Trading - How to Protect Your Account",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=xrF0eWQJYZk",
        tags: ["risk management", "capital", "2% rule", "youtube"],
        description: "Understand the 2% rule that professional traders use to manage risk. (780K+ views)",
        author: "Urban Forex",
        views: 780000,
        rating: 4.7
    },

    {
        id: 4.3,
        title: "Stop Loss & Take Profit Placement Strategy",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=_Dz8VJbVRCw",
        tags: ["stop loss", "take profit", "risk reward", "youtube"],
        description: "Learn exactly where to place your stop loss and take profit orders for maximum profitability. (1.1M+ views)",
        author: "Rayner Teo",
        views: 1100000,
        rating: 4.8
    },

    {
        id: 5.1,
        title: "Technical Analysis Basics For Forex Trading",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=SkaXWGPVRgk",
        tags: ["charts", "indicators", "trend", "youtube", "technical"],
        description: "Learn technical analysis fundamentals including candlesticks, trends, and chart analysis. (1.5M+ views)",
        author: "Rayner Teo",
        views: 1500000,
        rating: 4.8
    },

    {
        id: 5.2,
        title: "Understanding Candlestick Charts - Complete Trading Guide",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=QD3qxWvkpKg",
        tags: ["candlesticks", "charts", "patterns", "youtube"],
        description: "Master candlestick chart patterns and what they tell you about price action. (1.3M+ views)",
        author: "Trading 212",
        views: 1300000,
        rating: 4.7
    },

    {
        id: 5.3,
        title: "Chart Patterns That Actually Work - Pin Bars, Engulfing & More",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=j-Lmkq1MHNE",
        tags: ["chart patterns", "pin bar", "engulfing", "youtube"],
        description: "Learn the most profitable chart patterns used by professional traders. (980K+ views)",
        author: "Urban Forex",
        views: 980000,
        rating: 4.7
    },

    {
        id: 6.1,
        title: "How to Find Support & Resistance Levels Like a Pro",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=h-V4sJ8TfBk",
        tags: ["support", "resistance", "zones", "youtube", "levels"],
        description: "Advanced method to identify strong support and resistance levels that work. (1.2M+ views)",
        author: "Rayner Teo",
        views: 1200000,
        rating: 4.9
    },

    {
        id: 6.2,
        title: "Support and Resistance Trading Strategy - Tested & Proven",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=R3FqYJjQVlE",
        tags: ["support", "resistance", "strategy", "youtube"],
        description: "Learn a tested support and resistance trading strategy with high win rate. (890K+ views)",
        author: "Urban Forex",
        views: 890000,
        rating: 4.6
    },

    {
        id: 6.3,
        title: "Trend Trading Strategy - How to Trade With The Trend",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=5mMhPqpXFvQ",
        tags: ["trend", "strategy", "moving averages", "youtube"],
        description: "Master the art of trading with the trend using simple but powerful techniques. (1.4M+ views)",
        author: "Trading Rush",
        views: 1400000,
        rating: 4.8
    },

    {
        id: 6.4,
        title: "Moving Averages - Best Settings & Trading Strategies",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=DqHGP6Lmf20",
        tags: ["moving averages", "indicators", "youtube", "strategy"],
        description: "Learn how to use moving averages effectively and the best settings for different timeframes. (1.1M+ views)",
        author: "Rayner Teo",
        views: 1100000,
        rating: 4.7
    },

    {
        id: 6.5,
        title: "RSI Indicator Trading - Complete Guide & Strategies",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=r3Qg-Jm_L0M",
        tags: ["rsi", "indicators", "overbought", "youtube"],
        description: "Master the RSI indicator and use it for profitable trading signals. (920K+ views)",
        author: "Urban Forex",
        views: 920000,
        rating: 4.6
    },

    {
        id: 6.6,
        title: "Fundamental Analysis for Forex - Economic Events Matter",
        category: "Intermediate",
        type: "Video",
        level: "Intermediate",
        url: "https://www.youtube.com/watch?v=k1JKoVTcNXc",
        tags: ["fundamental analysis", "economic calendar", "news", "youtube"],
        description: "Learn how economic events and fundamental analysis impact currency values. (750K+ views)",
        author: "Investopedia",
        views: 750000,
        rating: 4.5
    },

    /* ========================= ADVANCED RESOURCES ========================= */

    {
        id: 7.1,
        title: "Smart Money Concepts (SMC) Explained - Advanced Trading",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=Kgp1Tq1T_Bw",
        tags: ["smc", "liquidity", "institutions", "youtube", "advanced"],
        description: "Understand Smart Money Concepts that institutional traders use. Liquidity sweeps, order blocks, and market structure. (890K+ views)",
        author: "ICT Concepts",
        views: 890000,
        rating: 4.8
    },

    {
        id: 7.2,
        title: "Institutional Order Blocks & Supply/Demand Trading",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=M5qMuFExHdE",
        tags: ["order blocks", "supply demand", "smc", "youtube"],
        description: "Learn how institutions trade using order blocks and supply/demand zones. (1.1M+ views)",
        author: "Trading Rush",
        views: 1100000,
        rating: 4.7
    },

    {
        id: 7.3,
        title: "Liquidity Sweeps & Institutional Trading Strategies",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=8nLa7C6FI1E",
        tags: ["liquidity", "sweeps", "institutions", "youtube"],
        description: "Master liquidity sweeps and how smart money uses them for profitable trades. (760K+ views)",
        author: "Trading Guru Academy",
        views: 760000,
        rating: 4.6
    },

    {
        id: 8.1,
        title: "Price Action Trading Strategies That Actually Work",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=5tWF5P1j3WA",
        tags: ["price action", "strategy", "candlesticks", "youtube", "advanced"],
        description: "Master advanced price action trading strategies with high probability setups. Proven methods used by professional traders. (1.4M+ views)",
        author: "Rayner Teo",
        views: 1400000,
        rating: 4.9
    },

    {
        id: 8.2,
        title: "Price Action Trading - Complete System & Setup Guide",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=H1wdmJC0FrQ",
        tags: ["price action", "system", "setups", "youtube"],
        description: "Complete price action trading system with entry, exit, and management rules. (970K+ views)",
        author: "Trading Guru Academy",
        views: 970000,
        rating: 4.8
    },

    {
        id: 8.3,
        title: "Multiple Timeframe Analysis - Pro Trading Technique",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=bLEFrTy_0LM",
        tags: ["timeframe", "analysis", "strategy", "youtube"],
        description: "Learn how to use multiple timeframe analysis for high probability trades. (840K+ views)",
        author: "Urban Forex",
        views: 840000,
        rating: 4.7
    },

    {
        id: 9.1,
        title: "Trading Psychology - Master Your Mindset & Emotions",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=iDlPIhX0SYk",
        tags: ["psychology", "discipline", "emotion", "youtube", "mindset"],
        description: "Master trading psychology to control emotions and build discipline. The difference between winning and losing traders. (1.6M+ views)",
        author: "Traders Tribe",
        views: 1600000,
        rating: 4.9
    },

    {
        id: 9.2,
        title: "How to Stop Losing Money in Forex - Psychology & Discipline",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=xrq6f1pFnqQ",
        tags: ["psychology", "losses", "discipline", "youtube"],
        description: "Learn the psychological principles that separate profitable traders from the rest. (1.2M+ views)",
        author: "Urban Forex",
        views: 1200000,
        rating: 4.8
    },

    {
        id: 9.3,
        title: "Building a Trading Plan - Step by Step Guide",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=fVLpj31Qimc",
        tags: ["trading plan", "system", "discipline", "youtube"],
        description: "Create a complete trading plan that guides your daily trading decisions. (920K+ views)",
        author: "Rayner Teo",
        views: 920000,
        rating: 4.8
    },

    {
        id: 9.4,
        title: "Backtesting Your Trading Strategy - The Right Way",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=cq5uw1dGBiw",
        tags: ["backtesting", "strategy", "testing", "youtube"],
        description: "Learn how to properly backtest your trading strategy to validate profitability. (650K+ views)",
        author: "Trading Rush",
        views: 650000,
        rating: 4.7
    },

    {
        id: 9.5,
        title: "Forex Trading Plan Template & How to Create One",
        category: "Advanced",
        type: "Video",
        level: "Advanced",
        url: "https://www.youtube.com/watch?v=YQNxvBYqfLU",
        tags: ["trading plan", "template", "structure", "youtube"],
        description: "Get a free trading plan template and learn how to create a professional trading plan. (780K+ views)",
        author: "Urban Forex",
        views: 780000,
        rating: 4.6
    }

];

/* =====================================================
   FEATURED RESOURCES
===================================================== */

const FEATURED_RESOURCES = [
    { id: 1.1, reason: "Most recommended for beginners", highlight: "Start here if you're new to Forex" },
    { id: 4.1, reason: "Critical skill for survival", highlight: "Risk management is everything" },
    { id: 7.1, reason: "Professional-level concept", highlight: "Used by institutional traders" }
];

/* =====================================================
   TRENDING RESOURCES
===================================================== */

const TRENDING_RESOURCES = [
    { id: 5.1, views: 12450, trendScore: 98 },
    { id: 8.1, views: 11230, trendScore: 95 },
    { id: 4.1, views: 9800, trendScore: 91 }
];

/* =====================================================
   RECOMMENDED LEARNING PATHS
===================================================== */

const LEARNING_PATHS = [
    {
        name: "Beginner Trader Path",
        steps: [1.1, 2.1, 3.1, 3.2, 3.3],
        description: "Start from zero and build foundational trading knowledge with YouTube tutorials."
    },
    {
        name: "Risk Management Focus Path",
        steps: [4.1, 4.2, 4.3, 6.1, 6.2],
        description: "Master capital protection, risk management, and technical analysis foundations."
    },
    {
        name: "Advanced Trader Path",
        steps: [7.1, 7.2, 8.1, 8.2, 9.1, 9.2],
        description: "Professional-level strategies, price action, and trading psychology."
    }
];

/* =====================================================
   RESOURCE CATEGORIES SUMMARY
===================================================== */

const RESOURCE_CATEGORIES = {
    Beginner: {
        total: 7,
        color: "#4ade80",
        description: "Start your trading journey here"
    },
    Intermediate: {
        total: 13,
        color: "#60a5fa",
        description: "Build strong technical skills"
    },
    Advanced: {
        total: 9,
        color: "#f97316",
        description: "Master professional strategies"
    }
};

/* =====================================================
   EXPORT (for JS modules if needed)
===================================================== */

if (typeof module !== "undefined") {
    module.exports = {
        RESOURCES_DATA,
        FEATURED_RESOURCES,
        TRENDING_RESOURCES,
        LEARNING_PATHS,
        RESOURCE_CATEGORIES
    };
}
