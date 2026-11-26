// Accessibility audit: a developer tool for this lesson

// Elements used by the tool
const auditButton = document.querySelector("#audit-button");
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

// Write your code below

