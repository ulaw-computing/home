// ============================================================
// Simplified accessibility view: you do not need to change this.
// When an element receives focus, this shows its role, name and
// state, roughly as assistive technology would receive them.
// It is a simplified teaching aid, NOT a real screen reader.
// It is wrapped in a function so that its names cannot clash with yours.
// ============================================================
(function () {
    const panel = document.createElement("div");
    panel.className = "a11y-view";
    panel.setAttribute("aria-hidden", "true");
    panel.innerHTML =
        '<p class="a11y-view-heading">Simplified accessibility view (not a screen reader): press Tab to move focus</p>' +
        '<p class="a11y-view-output">Nothing focused yet.</p>';
    document.body.append(panel);
    const output = panel.querySelector(".a11y-view-output");

    function implicitRole(element) {
        const tag = element.tagName;
        if (tag === "A") return element.hasAttribute("href") ? "link" : "";
        if (tag === "BUTTON" || tag === "SUMMARY") return "button";
        if (tag === "SELECT") return "combobox";
        if (tag === "TEXTAREA") return "textbox";
        if (tag === "INPUT") {
            const types = { checkbox: "checkbox", radio: "radio", submit: "button", button: "button", reset: "button" };
            return types[element.type] || "textbox";
        }
        if (/^H[1-6]$/.test(tag)) return "heading";
        return "";
    }

    function visibleText(element) {
        const copy = element.cloneNode(true);
        copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
        return copy.textContent.replace(/\s+/g, " ").trim();
    }

    function accessibleName(element, role) {
        const labelledBy = element.getAttribute("aria-labelledby");
        if (labelledBy) {
            return labelledBy.split(" ")
                .map((id) => document.getElementById(id))
                .filter((label) => label)
                .map((label) => visibleText(label))
                .join(" ");
        }
        if (element.getAttribute("aria-label")) return element.getAttribute("aria-label").trim();
        if (element.labels && element.labels.length > 0) return visibleText(element.labels[0]);
        if (element.tagName === "IMG") return element.getAttribute("alt") || "";
        const nameFromContent = ["button", "link", "tab", "heading", "menuitem", "switch", "checkbox", "radio", "option"];
        if (nameFromContent.includes(role)) {
            const text = visibleText(element);
            if (text) return text;
        }
        return element.getAttribute("title") || "";
    }

    function states(element) {
        const list = [];
        const aria = (name) => element.getAttribute(name);
        if (aria("aria-selected") === "true") list.push("selected");
        if (aria("aria-pressed") === "true") list.push("pressed");
        if (aria("aria-pressed") === "false") list.push("not pressed");
        if (aria("aria-expanded") === "true") list.push("expanded");
        if (aria("aria-expanded") === "false") list.push("collapsed");
        if (aria("aria-checked") === "true" || element.checked === true) list.push("checked");
        if (aria("aria-checked") === "false" || element.checked === false) list.push("not checked");
        if (aria("aria-current")) list.push("current");
        if (aria("aria-invalid") === "true") list.push("invalid");
        if (element.disabled || aria("aria-disabled") === "true") list.push("disabled");
        return list;
    }

    function describe(element) {
        if (element.closest('[aria-hidden="true"]')) {
            return { text: "This element is hidden from assistive technology, but it can still be focused!", warning: true };
        }
        const role = element.getAttribute("role") || implicitRole(element) || "(no role)";
        const name = accessibleName(element, role);
        const parts = [role, name ? `"${name}"` : "(no name!)", ...states(element)];
        return { text: parts.join(", "), warning: !name || role === "(no role)" };
    }

    document.addEventListener("focusin", (event) => {
        if (event.target === document.body) return;
        const result = describe(event.target);
        output.textContent = result.text;
        output.classList.toggle("a11y-view-warning", result.warning);
    });
})();

// Write your code below

