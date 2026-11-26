// Members' area: accounts and signing in

// ============================================================
// THE "SERVER"
// On a real site, this part runs on the server, never in the browser.
// It is in the browser here so that you can see and change it.
// ============================================================

// The users table in the database
const users = [];

// Shows the users table in the developer tool, as an attacker would see it
function showDatabase() {
    const list = document.querySelector("#database");
    list.replaceChildren();
    users.forEach((user) => {
        const item = document.createElement("li");
        item.textContent = JSON.stringify(user);
        list.append(item);
    });
}

// Saves a new user
async function registerUser(email, password) {
    users.push({ email: email, password: password });
    showDatabase();
}

// Returns true if the email address and password are correct
async function checkLogin(email, password) {
    const user = users.find((item) => item.email === email);
    return user !== undefined && user.password === password;
}

// Helpers: you will use these later in the lesson
// Turns bytes into a string of hexadecimal digits, such as "9f86d0..."
function toHex(buffer) {
    return [...new Uint8Array(buffer)]
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Returns 16 random bytes, as hexadecimal, to use as a salt
function randomSalt() {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return toHex(bytes);
}

// ============================================================
// THE PAGE
// ============================================================

const registerForm = document.querySelector("#register-form");
const registerMessage = document.querySelector("#register-message");
const signInForm = document.querySelector("#sign-in-form");
const signInMessage = document.querySelector("#sign-in-message");

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#register-email").value.trim().toLowerCase();
    const password = document.querySelector("#register-password").value;

    await registerUser(email, password);
    registerMessage.textContent = `Account created for ${email}.`;
    registerForm.reset();
});

signInForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#sign-in-email").value.trim().toLowerCase();
    const password = document.querySelector("#sign-in-password").value;

    const correct = await checkLogin(email, password);
    signInMessage.textContent = correct
        ? `Welcome back, ${email}.`
        : "The email address or password is incorrect.";
});

// Three existing members
async function addExampleUsers() {
    await registerUser("amara@example.com", "password123");
    await registerUser("tom@example.com", "password123");
    await registerUser("li@example.com", "otter canal biscuit");
}
addExampleUsers();

// Write your code below

