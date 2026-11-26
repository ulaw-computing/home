// Class timetable

// ---------- Rotating notices ----------
const notices = [
    "Yoga Flow moves to the sports hall this week.",
    "The pool closes at 4pm on Sunday for a gala.",
    "Body Pump has a new instructor, Jo, from Monday.",
    "Book classes up to seven days in advance."
];
const noticeText = document.querySelector("#notice");
let noticeIndex = 0;

function showNextNotice() {
    noticeIndex = (noticeIndex + 1) % notices.length;
    noticeText.textContent = notices[noticeIndex];
}

let noticeTimer = setInterval(showNextNotice, 3000);

// ---------- Day filter ----------
const dayFilter = document.querySelector(".day-filter");
const sessions = document.querySelectorAll(".session");

dayFilter.addEventListener("click", (event) => {
    const option = event.target.closest(".day-option");
    if (!option) {
        return;
    }

    dayFilter.querySelectorAll(".day-option").forEach((item) => {
        item.classList.toggle("selected", item === option);
    });

    sessions.forEach((session) => {
        const show = option.dataset.day === "all" || session.dataset.day === option.dataset.day;
        session.hidden = !show;
    });
});

// ---------- Favourites ----------
document.querySelector("#timetable").addEventListener("click", (event) => {
    const star = event.target.closest(".favourite");
    if (!star) {
        return;
    }

    const isFavourite = star.textContent === "☆";
    star.textContent = isFavourite ? "★" : "☆";
});

// Write your code below

