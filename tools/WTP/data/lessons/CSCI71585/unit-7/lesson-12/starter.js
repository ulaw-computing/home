// Hollin Lane Community Library

// ---------- Rotating banner ----------
const bannerMessages = [
    "Free Wi-Fi for all members.",
    "Print and scan from 10p a page.",
    "Borrow e-books and audiobooks with your library card.",
    "The library is closed on bank holidays."
];
const bannerText = document.querySelector("#banner-text");
let bannerIndex = 0;

setInterval(() => {
    bannerIndex = (bannerIndex + 1) % bannerMessages.length;
    bannerText.textContent = bannerMessages[bannerIndex];
}, 2500);

// ---------- Study room booking ----------
document.querySelector("#book-room").addEventListener("click", () => {
    document.querySelector("#room-message").textContent =
        "Room booking opens soon. In the meantime, please ask at the front desk.";
});

// ---------- Join form ----------
const joinForm = document.querySelector("#join-form");
const branchSelect = document.querySelector("#branch");
const postcodeInput = document.querySelector("#postcode");
const postcodeError = document.querySelector("#postcode-error");

// Send the form as soon as a library is chosen
branchSelect.addEventListener("change", () => {
    joinForm.requestSubmit();
});

joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const postcodePattern = /^[A-Z]{1,2}[0-9][0-9A-Z]? ?[0-9][A-Z]{2}$/i;
    if (!postcodePattern.test(postcodeInput.value.trim())) {
        postcodeError.textContent = "Invalid";
        return;
    }

    postcodeError.textContent = "";
    joinForm.reset();
});

// ============================================================
// Accessibility audit from lesson 10: you do not need to change this.
// It is wrapped in a function so that its names cannot clash with yours.
// ============================================================
(function () {
    const auditSummary = document.querySelector("#audit-summary");
    const auditResults = document.querySelector("#audit-results");

    // Returns a short description of an element, such as <img src="images/unit-7/pool.svg">,
    // so that each problem in the report says where it is
    function describeElement(element) {
        const tag = element.tagName.toLowerCase();
        const id = element.id ? ` id="${element.id}"` : "";
        const src = element.getAttribute("src") ? ` src="${element.getAttribute("src")}"` : "";
        const href = element.getAttribute("href") ? ` href="${element.getAttribute("href")}"` : "";
        return `<${tag}${id}${src}${href}>`;
    }

    // Selects elements on the page, ignoring the audit panel itself
    function pageElements(selector) {
        return [...document.querySelectorAll(selector)]
            .filter((element) => !element.closest(".dev-tool"));
    }

    let problems = [];

    function report(criterion, message, element) {
        problems.push({ criterion: criterion, message: message, element: element });
    }

    function runAudit() {
        problems = [];

        if (!document.documentElement.lang) {
            report("3.1.1", "The page has no lang attribute.", null);
        }

        const title = document.title.trim().toLowerCase();
        if (title === "" || title === "page" || title === "untitled" || title === "document") {
            report("2.4.2", `The page title "${document.title}" does not describe the page.`, null);
        }

        pageElements("img").forEach((image) => {
            if (!image.hasAttribute("alt")) {
                report("1.1.1", "Image has no alt attribute.", image);
            }
        });

        pageElements("input, select, textarea").forEach((control) => {
            const hasLabel = control.labels.length > 0
                || control.getAttribute("aria-label")
                || control.getAttribute("aria-labelledby");
            if (!hasLabel) {
                report("3.3.2", "Form control has no label.", control);
            }
        });

        pageElements("a[href], button").forEach((control) => {
            const hasText = control.textContent.trim() !== "";
            const hasLabel = control.getAttribute("aria-label") || control.getAttribute("aria-labelledby");
            const hasImageAlt = [...control.querySelectorAll("img")].some((image) => image.alt.trim() !== "");
            if (!hasText && !hasLabel && !hasImageAlt) {
                report("4.1.2", "Link or button has no accessible name.", control);
            }
        });

        const vagueText = ["click here", "here", "read more", "more", "link"];
        pageElements("a[href]").forEach((link) => {
            if (vagueText.includes(link.textContent.trim().toLowerCase())) {
                report("2.4.4", `Link text "${link.textContent.trim()}" does not say where the link goes.`, link);
            }
        });

        const headings = pageElements("h1, h2, h3, h4, h5, h6");
        let previousLevel = 0;
        headings.forEach((heading) => {
            const level = Number(heading.tagName[1]);
            if (previousLevel > 0 && level > previousLevel + 1) {
                report("1.3.1", `Heading level jumps from h${previousLevel} to h${level}.`, heading);
            }
            previousLevel = level;
        });

        if (pageElements("h1").length !== 1) {
            report("1.3.1", "The page should have exactly one h1.", null);
        }

        const seenIds = {};
        pageElements("[id]").forEach((element) => {
            if (seenIds[element.id]) {
                report("4.1.2", `The id "${element.id}" is used more than once.`, element);
            }
            seenIds[element.id] = true;
        });

        pageElements("[tabindex]").forEach((element) => {
            if (Number(element.getAttribute("tabindex")) > 0) {
                report("2.4.3", "A positive tabindex changes the focus order.", element);
            }
        });

        // Extra check: placeholder words or file names as alt text
        const poorAlt = ["photo", "image", "picture", "graphic"];
        pageElements("img[alt]").forEach((image) => {
            const alt = image.alt.trim().toLowerCase();
            if (poorAlt.includes(alt) || /\.(jpe?g|png|gif|svg|webp)$/.test(alt)) {
                report("1.1.1", `Alt text "${image.alt}" does not describe the image.`, image);
            }
        });

        auditResults.replaceChildren();
        problems.forEach((problem) => {
            const item = document.createElement("li");
            const criterion = document.createElement("code");
            criterion.textContent = problem.criterion;
            item.append(criterion, ` ${problem.message}`);
            if (problem.element) {
                item.append(` ${describeElement(problem.element)}`);
            }
            auditResults.append(item);
        });

        auditSummary.textContent = problems.length === 0
            ? "No problems found by the automated checks. Now test by hand."
            : `${problems.length} possible problems found.`;
    }

    document.querySelector("#audit-button").addEventListener("click", runAudit);
})();

// Write your code below

