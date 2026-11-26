// Membership application form

// Elements used throughout the page
const joinForm = document.querySelector("#join-form");
const emailInput = document.querySelector("#email");
const formError = document.querySelector("#form-error");

joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!emailInput.value.includes("@")) {
        formError.textContent = "Error 422: invalid input";
        return;
    }

    formError.textContent = "";
    joinForm.reset();
});

// Write your code below

