// Members' area: access control

// ============================================================
// THE "SERVER"
// On a real site, this part runs on the server, never in the browser.
// ============================================================

const users = [
    { id: 1, name: "Amara Okafor", email: "amara@example.com", role: "member" },
    { id: 2, name: "Tom Hughes", email: "tom@example.com", role: "member" },
    { id: 3, name: "Priya Shah", email: "priya@riverside-leisure.example", role: "staff" }
];

const bookings = [
    { id: 101, memberId: 1, className: "Morning Yoga", date: "2027-01-18", notes: "Emergency contact: 0113 496 0123" },
    { id: 102, memberId: 2, className: "Spin", date: "2027-01-20", notes: "Emergency contact: 0113 496 0456" },
    { id: 103, memberId: 1, className: "Family Swim", date: "2027-01-23", notes: "Two adults and two children" }
];

// On a real site, the server would find the user from their session (Lesson 4)
let currentUserId = 1;

function getCurrentUser() {
    return users.find((user) => user.id === currentUserId) || null;
}

// Everything the server can do. Each action receives the signed-in user and the request's data.
const actions = {
    listMyBookings(user) {
        return bookings.filter((booking) => booking.memberId === user.id);
    },

    viewBooking(user, data) {
        const booking = bookings.find((item) => item.id === Number(data.bookingId));
        return booking || { error: "Booking not found" };
    },

    updateProfile(user, data) {
        Object.assign(user, data);
        return { message: "Profile updated", user: user };
    },

    listMembers(user) {
        return users;
    },

    deleteMember(user, data) {
        const index = users.findIndex((item) => item.id === Number(data.memberId));
        if (index === -1) {
            return { error: "Member not found" };
        }
        users.splice(index, 1);
        return { message: "Member deleted" };
    }
};

// Receives every request sent to the server
function handleRequest(action, data) {
    const user = getCurrentUser();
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

function showResponse(element, response) {
    element.textContent = JSON.stringify(response, null, 2);
}

function render() {
    const user = getCurrentUser();
    document.querySelector("#signed-in").textContent = user
        ? `Signed in as ${user.name} (${user.role})`
        : "Not signed in";
    document.querySelector("#display-name").value = user ? user.name : "";

    const myBookings = document.querySelector("#my-bookings");
    myBookings.innerHTML = "";
    const list = user ? handleRequest("listMyBookings") : [];
    list.forEach((booking) => {
        const item = document.createElement("li");
        item.textContent = `Booking ${booking.id}: ${booking.className} on ${booking.date}`;
        myBookings.appendChild(item);
    });

    // Only staff can see the staff panel
    const staffPanel = document.querySelector("#staff-panel");
    staffPanel.hidden = !user || user.role !== "staff";
    const memberList = document.querySelector("#member-list");
    memberList.innerHTML = "";
    if (!staffPanel.hidden) {
        handleRequest("listMembers").forEach((member) => {
            const item = document.createElement("li");
            item.textContent = `${member.name} (${member.role})`;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "button button-small";
            button.textContent = `Delete ${member.name}`;
            button.addEventListener("click", () => {
                handleRequest("deleteMember", { memberId: member.id });
                render();
            });
            item.appendChild(button);
            memberList.appendChild(item);
        });
    }
}

document.querySelector("#current-user").addEventListener("change", (event) => {
    currentUserId = Number(event.target.value);
    render();
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const response = handleRequest("viewBooking", { bookingId: document.querySelector("#booking-id").value });
    showResponse(document.querySelector("#booking-details"), response);
});

document.querySelector("#profile-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const response = handleRequest("updateProfile", { name: document.querySelector("#display-name").value });
    document.querySelector("#profile-message").textContent = response.error || response.message;
    render();
});

// The Request Sender: sends any action, with any data
document.querySelector("#send-request").addEventListener("click", () => {
    const output = document.querySelector("#response");
    let data;
    try {
        data = JSON.parse(document.querySelector("#request-data").value || "{}");
    } catch {
        output.textContent = "That is not valid JSON. Check the quote marks and brackets.";
        return;
    }
    showResponse(output, handleRequest(document.querySelector("#request-action").value, data));
    render();
});

render();

// Write your code below

