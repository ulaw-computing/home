// Members' news: logging and cookie consent

// ============================================================
// THIRD-PARTY TRACKING SCRIPTS (fictional)
// On a real site, these would load scripts from other companies, which set their own cookies.
// ============================================================

const tracking = { analytics: false, marketing: false };

function addTrackerLog(text) {
    const item = document.createElement("li");
    item.textContent = text;
    document.querySelector("#tracker-log").appendChild(item);
}

function startAnalytics() {
    if (!tracking.analytics) {
        tracking.analytics = true;
        addTrackerLog("Analytics started: page visit sent to stats.example");
    }
}

function startMarketing() {
    if (!tracking.marketing) {
        tracking.marketing = true;
        addTrackerLog("Marketing started: visitor ID shared with ads.example");
    }
}

// Both start as soon as the page loads
startAnalytics();
startMarketing();

document.querySelector("#accept-all").addEventListener("click", () => {
    document.querySelector("#cookie-notice").hidden = true;
});

// ============================================================
// THE "SERVER" LOG
// ============================================================

function logEvent(level, message, details) {
    const entry = { time: new Date().toISOString(), level: level, message: message, details: details };
    const item = document.createElement("li");
    item.textContent = JSON.stringify(entry);
    document.querySelector("#server-log").appendChild(item);
}

// Some events from the server, for testing the log
document.querySelector("#simulate-events").addEventListener("click", () => {
    logEvent("INFO", "Sign-in succeeded", { email: "amara@example.com" });
    logEvent("WARNING", "Sign-in failed", { email: "tom@example.com", password: "lantern pebble fx" });
    logEvent("INFO", "Password reset requested", { email: "tom@example.com", token: "9f3c2a7d41b8e6f0" });
    logEvent("ERROR", "Payment failed", { email: "amara@example.com", amount: "£42.00", reason: "Card declined" });
});

// Write your code below

