// Members' area: sessions and cookies

// ============================================================
// THE "SERVER"
// On a real site, this part runs on the server, never in the browser.
// ============================================================

// Every session the server knows about, by session ID
const sessions = {};
let nextSessionNumber = 1;

// Starts a session for a member, and returns its ID
function createSession(email) {
    const id = "session-" + nextSessionNumber;
    nextSessionNumber += 1;
    sessions[id] = { email: email };
    return id;
}

// Returns the email address of the member a session belongs to, or null
function getSessionUser(id) {
    const session = sessions[id];
    return session ? session.email : null;
}

// ============================================================
// THE PAGE
// ============================================================

const signedIn = document.querySelector("#signed-in");

// Reads the session ID from the page's cookies
function readSessionCookie() {
    const match = document.cookie.match(/(?:^|; )rlc_demo_session=([^;]*)/);
    return match ? match[1] : null;
}

function showSignedIn() {
    const email = getSessionUser(readSessionCookie());
    signedIn.textContent = email ? `Signed in as ${email}` : "Not signed in";
}

document.querySelector("#sign-in").addEventListener("click", () => {
    const email = document.querySelector("#member").value;
    const id = createSession(email);
    document.cookie = `rlc_demo_session=${id}`;
    showSignedIn();
});

document.querySelector("#sign-out").addEventListener("click", () => {
    document.cookie = "rlc_demo_session=; Max-Age=0";
    showSignedIn();
});

// The attacker's tool: pretends to be whoever owns a session ID
document.querySelector("#try-session").addEventListener("click", () => {
    const id = document.querySelector("#stolen-id").value.trim();
    const email = getSessionUser(id);
    document.querySelector("#attack-result").textContent = email
        ? `Success: the server thinks you are ${email}.`
        : "Failed: the server does not recognise that session.";
});

showSignedIn();

// Write your code below

