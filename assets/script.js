const categorySelect = document.getElementById("category");
const urgentButton = document.getElementById("urgent");
const simpleButton = document.getElementById("simple");
const entries = [...document.querySelectorAll(".entry")];

function updateDashboard() {
    let visibleCount = 0;
    let reviewedCount = 0;
    let priorityCount = 0;

    entries.forEach((entry) => {
        const reviewed = entry.querySelector("input").checked;

        entry.classList.toggle("reviewed", reviewed);
        reviewedCount += Number(reviewed);
        priorityCount += Number(!reviewed && entry.dataset.priority === "high");

        const matchesCategory =
            categorySelect.value === "all" ||
            categorySelect.value === entry.dataset.cat;
        const matchesPriority =
            urgentButton.getAttribute("aria-pressed") !== "true" ||
            entry.dataset.priority === "high";

        entry.hidden = !(matchesCategory && matchesPriority);
        if (!entry.hidden) {
            visibleCount += 1;
        }
    });

    document.getElementById("count").textContent =
        visibleCount === 0
            ? "No example updates match these filters."
            : `${visibleCount} example update${visibleCount === 1 ? "" : "s"}`;
    document.getElementById("reviewed-count").textContent = reviewedCount;
    document.getElementById("priority-count").textContent = priorityCount;
}

categorySelect.addEventListener("change", updateDashboard);

urgentButton.addEventListener("click", () => {
    const isPressed = urgentButton.getAttribute("aria-pressed") !== "true";
    urgentButton.setAttribute("aria-pressed", String(isPressed));
    updateDashboard();
});

simpleButton.addEventListener("click", () => {
    const isPressed = simpleButton.getAttribute("aria-pressed") !== "true";
    simpleButton.setAttribute("aria-pressed", String(isPressed));
    document.body.classList.toggle("light", isPressed);
});

entries.forEach((entry) => {
    entry.querySelector("input").addEventListener("change", updateDashboard);
});

document.getElementById("reset").addEventListener("click", () => {
    categorySelect.value = "all";
    urgentButton.setAttribute("aria-pressed", "false");
    simpleButton.setAttribute("aria-pressed", "false");
    document.body.classList.remove("light");

    entries.forEach((entry) => {
        entry.querySelector("input").checked = false;
    });

    updateDashboard();
});

updateDashboard();
