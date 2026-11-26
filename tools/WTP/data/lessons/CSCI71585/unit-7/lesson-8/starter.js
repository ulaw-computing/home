// Contact form

// Elements used throughout the page
const contactForm = document.querySelector("#contact-form");
const topicSelect = document.querySelector("#topic");
const phoneInput = document.querySelector("#phone");
const phoneError = document.querySelector("#phone-error");
const thanks = document.querySelector("#thanks");
const callSwitch = document.querySelector(".switch");

// Send the form as soon as a topic is chosen, to save a click
topicSelect.addEventListener("change", () => {
    contactForm.requestSubmit();
});

// The home-made switch
callSwitch.addEventListener("click", () => {
    callSwitch.classList.toggle("on");
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const phone = phoneInput.value.trim();
    if (phone !== "" && !/^[0-9 ]{10,14}$/.test(phone)) {
        phoneInput.classList.add("invalid");
        phoneError.textContent = "Invalid";
        return;
    }

    phoneInput.classList.remove("invalid");
    phoneError.textContent = "";
    thanks.textContent = "Thank you. Your message has been sent, and we will reply within two working days.";
    contactForm.reset();
});

// Write your code below

