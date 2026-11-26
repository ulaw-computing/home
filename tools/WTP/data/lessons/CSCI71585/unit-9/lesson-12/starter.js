// Class reviews: a complete application, with many security problems to find

// The payment provider key, for taking payments for bookings
const RIVERPAY_KEY = "rp_live_q8w2e6r4t1y9u3i7";

// ============================================================
// THE "SERVER"
// On a real site, this part runs on the server, never in the browser.
// ============================================================

let db;

function logEvent(message, details) {
    const item = document.createElement("li");
    item.textContent = `${new Date().toISOString()} ${message} ${JSON.stringify(details)}`;
    document.querySelector("#server-log").appendChild(item);
}

async function setUpDatabase() {
    const SQL = await initSqlJs({
        locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });
    db = new SQL.Database();
    db.run(`
        CREATE TABLE members (id INTEGER PRIMARY KEY, username TEXT, password TEXT, role TEXT);
        INSERT INTO members (username, password, role) VALUES
            ('priya', 'Riverside!Staff2027', 'staff'),
            ('amara', 'otter canal biscuit', 'member'),
            ('tom', 'lantern pebble fox', 'member');

        CREATE TABLE bookings (id INTEGER PRIMARY KEY, username TEXT, className TEXT, date TEXT);
        INSERT INTO bookings (id, username, className, date) VALUES
            (201, 'amara', 'Morning Yoga', '2027-02-01'),
            (202, 'tom', 'Spin', '2027-02-03'),
            (203, 'amara', 'Family Swim', '2027-02-06');

        CREATE TABLE reviews (id INTEGER PRIMARY KEY, author TEXT, text TEXT);
        INSERT INTO reviews (author, text) VALUES
            ('amara', 'A lovely, calm yoga class with a brilliant instructor.'),
            ('tom', 'Spin is hard work, but the music is great!');
    `);
}

// Returns the member with this username and password, or null
function login(username, password) {
    logEvent("Sign-in attempt", { username: username, password: password });
    const sql = `SELECT username, role FROM members WHERE username = '${username}' AND password = '${password}'`;
    const result = db.exec(sql);
    if (result.length === 0) {
        return null;
    }
    const [name, role] = result[0].values[0];
    return { username: name, role: role };
}

function getReviews() {
    const result = db.exec("SELECT id, author, text FROM reviews");
    if (result.length === 0) {
        return [];
    }
    return result[0].values.map(([id, author, text]) => ({ id: id, author: author, text: text }));
}

// Each action receives the signed-in user, as sent by the page, and the request's data
const actions = {
    viewBooking(user, data) {
        const statement = db.prepare("SELECT id, username, className, date FROM bookings WHERE id = ?");
        statement.bind([Number(data.bookingId)]);
        const booking = statement.step() ? statement.getAsObject() : null;
        statement.free();
        return booking || { error: "Booking not found" };
    },

    addReview(user, data) {
        const statement = db.prepare("INSERT INTO reviews (author, text) VALUES (?, ?)");
        statement.run([user.username, String(data.text)]);
        statement.free();
        return { message: "Review posted" };
    },

    deleteReview(user, data) {
        const statement = db.prepare("DELETE FROM reviews WHERE id = ?");
        statement.run([Number(data.reviewId)]);
        statement.free();
        return { message: "Review deleted" };
    }
};

function handleRequest(user, action, data) {
    if (!user) {
        return { error: "Not signed in" };
    }
    if (!actions[action]) {
        return { error: "Unknown action" };
    }
    return actions[action](user, data || {});
}

// ============================================================
// THE PAGE
// ============================================================

// The signed-in user is kept in local storage
function getSignedInUser() {
    try {
        return JSON.parse(localStorage.getItem("session"));
    } catch {
        return null;
    }
}

function showReviews() {
    const user = getSignedInUser();
    const list = document.querySelector("#reviews");
    list.innerHTML = "";
    getReviews().forEach((review) => {
        list.insertAdjacentHTML("beforeend", `<li><strong>${review.author}:</strong> ${review.text}</li>`);
        if (user && user.role === "staff") {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "button button-small";
            button.textContent = "Delete";
            button.addEventListener("click", () => {
                handleRequest(user, "deleteReview", { reviewId: review.id });
                render();
            });
            list.lastElementChild.appendChild(button);
        }
    });
}

function render() {
    const user = getSignedInUser();
    document.querySelector("#signed-in").textContent = user
        ? `Signed in as ${user.username} (${user.role})`
        : "Not signed in";
    document.querySelector("#sign-in-card").hidden = Boolean(user);
    document.querySelector("#account-card").hidden = !user;
    document.querySelector("#review-form").hidden = !user;
    document.querySelector("#staff-panel").hidden = !user || user.role !== "staff";
    showReviews();
}

document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#login-message");
    try {
        const member = login(
            document.querySelector("#username").value,
            document.querySelector("#password").value
        );
        if (member) {
            localStorage.setItem("session", JSON.stringify(member));
            message.textContent = "";
            render();
        } else {
            message.textContent = "Incorrect username or password.";
        }
    } catch (error) {
        message.textContent = `Database error: ${error.message}`;
    }
});

document.querySelector("#sign-out").addEventListener("click", () => {
    localStorage.removeItem("session");
    render();
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const booking = handleRequest(getSignedInUser(), "viewBooking", { bookingId: document.querySelector("#booking-id").value });
    document.querySelector("#booking-details").textContent = booking.error
        || `Booking ${booking.id}: ${booking.className} on ${booking.date}, for ${booking.username}`;
});

document.querySelector("#review-form").addEventListener("submit", (event) => {
    event.preventDefault();
    handleRequest(getSignedInUser(), "addReview", { text: document.querySelector("#review-text").value });
    document.querySelector("#review-text").value = "";
    render();
});

// Analytics and the cookie notice
function startAnalytics() {
    const item = document.createElement("li");
    item.textContent = "Analytics started: page visit sent to stats.example";
    document.querySelector("#tracker-log").appendChild(item);
}

startAnalytics();

document.querySelector("#cookie-continue").addEventListener("click", () => {
    document.querySelector("#cookie-notice").hidden = true;
});

// Developer tools
document.querySelector("#set-storage").addEventListener("click", () => {
    localStorage.setItem(document.querySelector("#storage-key").value, document.querySelector("#storage-value").value);
    render();
});

document.querySelector("#send-request").addEventListener("click", () => {
    const output = document.querySelector("#response");
    let data;
    try {
        data = JSON.parse(document.querySelector("#request-data").value || "{}");
    } catch {
        output.textContent = "That is not valid JSON. Check the quote marks and brackets.";
        return;
    }
    output.textContent = JSON.stringify(handleRequest(getSignedInUser(), document.querySelector("#request-action").value, data));
    render();
});

// Start the page
document.querySelector("#updated").textContent = typeof dayjs !== "undefined"
    ? dayjs("2027-01-11").format("D MMMM YYYY")
    : "2027-01-11";

setUpDatabase().then(render);

// Write your code below

