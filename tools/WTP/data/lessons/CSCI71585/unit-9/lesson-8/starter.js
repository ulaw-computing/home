// Timetable: managing third-party code

const classes = [
    { name: "Morning Yoga", start: "2027-01-18T07:30" },
    { name: "Aqua Aerobics", start: "2027-01-19T18:00" },
    { name: "Spin", start: "2027-01-20T12:15" },
    { name: "Family Swim", start: "2027-01-23T10:00" }
];

// Shows the timetable, using the Day.js library to format dates if it has loaded
function showTimetable() {
    const list = document.querySelector("#timetable");
    const status = document.querySelector("#library-status");
    const libraryLoaded = typeof dayjs !== "undefined";
    status.textContent = libraryLoaded
        ? "Date library loaded."
        : "The date library did not load, so dates are shown unformatted.";
    list.innerHTML = "";
    classes.forEach((session) => {
        const item = document.createElement("li");
        const when = libraryLoaded ? dayjs(session.start).format("dddd D MMMM, HH:mm") : session.start;
        item.textContent = `${session.name}: ${when}`;
        list.appendChild(item);
    });
}

showTimetable();

// ============================================================
// THE PROJECT'S DETAILS, FOR THE DEPENDENCY CHECKER AND SECRET SCANNER
// ============================================================

// The libraries the project depends on, as listed in its package.json file
const dependencies = [
    { name: "dayjs", version: "1.11.10" },
    { name: "jquery", version: "3.4.1" },
    { name: "lodash", version: "4.17.15" },
    { name: "minimist", version: "1.2.5" },
    { name: "chart.js", version: "4.4.1" }
];

// Known vulnerabilities, from a vulnerability database
const advisories = [
    { name: "jquery", fixedIn: "3.5.0", id: "CVE-2020-11022", summary: "Cross-site scripting when passing HTML to jQuery's DOM methods" },
    { name: "lodash", fixedIn: "4.17.19", id: "CVE-2020-8203", summary: "Prototype pollution in zipObjectDeep" },
    { name: "lodash", fixedIn: "4.17.21", id: "CVE-2021-23337", summary: "Command injection in the template function" },
    { name: "minimist", fixedIn: "1.2.6", id: "CVE-2021-44906", summary: "Prototype pollution" }
];

// The project's files. The keys and passwords here are fictional.
const projectFiles = {
    "index.html": `<h1>Riverside Leisure Centre</h1>\n<p>Book a class online.</p>`,
    "js/booking.js": `const paymentKey = "rp_live_k7f2m9q4x8z1w6v3";\nfetch("https://api.riverpay.example/charge", { headers: { Authorization: paymentKey } });`,
    "js/timetable.js": `// Loads the timetable\nconst timetableUrl = "/data/timetable.json";`,
    ".env": `DATABASE_USER=riverside\nDATABASE_PASSWORD=Leisure2027!`,
    "README.md": `# Riverside Leisure Centre\nRun npm install, then npm start.`
};

// Write your code below

