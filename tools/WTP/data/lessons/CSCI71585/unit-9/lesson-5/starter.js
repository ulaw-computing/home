// Members' area: a real SQL database, running in the browser

// ============================================================
// THE "SERVER"
// On a real site, the database and this code run on the server.
// ============================================================

let db;

// Creates the database tables and adds some example data
async function setUpDatabase() {
    const SQL = await initSqlJs({
        locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });
    db = new SQL.Database();
    db.run(`
        CREATE TABLE members (id INTEGER PRIMARY KEY, username TEXT, password TEXT, email TEXT, role TEXT);
        INSERT INTO members (username, password, email, role) VALUES
            ('admin', 'Riverside!Staff2027', 'manager@riverside-leisure.example', 'staff'),
            ('amara', 'otter canal biscuit', 'amara@example.com', 'member'),
            ('tom', 'lantern pebble fox', 'tom@example.com', 'member');

        CREATE TABLE classes (id INTEGER PRIMARY KEY, name TEXT, day TEXT, level TEXT);
        INSERT INTO classes (name, day, level) VALUES
            ('Morning Yoga', 'Monday', 'Beginner'),
            ('Aqua Aerobics', 'Tuesday', 'All levels'),
            ('Spin', 'Wednesday', 'Intermediate'),
            ('Power Yoga', 'Thursday', 'Advanced'),
            ('Family Swim', 'Saturday', 'All levels');
    `);
}

// Adds a query to the developer tool's log
function logQuery(text) {
    const item = document.createElement("li");
    item.textContent = text;
    document.querySelector("#query-log").prepend(item);
}

// Returns the member with this username and password, or null
function login(username, password) {
    const sql = `SELECT username, role FROM members WHERE username = '${username}' AND password = '${password}'`;
    logQuery(sql);
    const result = db.exec(sql);
    if (result.length === 0) {
        return null;
    }
    const row = result[0].values[0];
    return { username: row[0], role: row[1] };
}

// Returns every class whose name contains the search term
function searchClasses(term) {
    const sql = `SELECT name, day, level FROM classes WHERE name LIKE '%${term}%'`;
    logQuery(sql);
    const result = db.exec(sql);
    if (result.length === 0) {
        return [];
    }
    return result[0].values.map((row) => ({ name: row[0], day: row[1], level: row[2] }));
}

// ============================================================
// THE PAGE
// ============================================================

document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#login-result");
    try {
        const member = login(
            document.querySelector("#username").value,
            document.querySelector("#password").value
        );
        message.textContent = member
            ? `Welcome, ${member.username}. You are signed in as ${member.role}.`
            : "Incorrect username or password.";
    } catch (error) {
        message.textContent = `Database error: ${error.message}`;
    }
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#search-message");
    const list = document.querySelector("#results");
    list.innerHTML = "";
    try {
        const classes = searchClasses(document.querySelector("#search").value);
        message.textContent = `${classes.length} classes found.`;
        classes.forEach((found) => {
            const item = document.createElement("li");
            item.textContent = `${found.name}: ${found.day}, ${found.level}`;
            list.appendChild(item);
        });
    } catch (error) {
        message.textContent = `Database error: ${error.message}`;
    }
});

setUpDatabase().then(() => {
    document.querySelector("#database-status").textContent = "Database ready";
});

// Write your code below

