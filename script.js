/* 
====================================================
 Little Love Notes – Final Project (Nicole Tey)

 This page demonstrates:
 • Cohesive design with CSS (soft colors, cards, rounded corners).
 • Tracking data with variables (click count + last click time).
 • Functions to update the page content.
 • DOM changes when buttons are clicked.
 • AJAX request to load affirmations from an external .txt file.
====================================================
*/

// Simple tracking variables
let clickCount = 0;
let lastClickTime = null;
let affirmations = [];

// Backup affirmations in case the text file can't be loaded
const fallbackAffirmations = [
    "You are allowed to take up space and be fully seen.",
    "You are doing better than you give yourself credit for.",
    "The version of you you’re becoming is so proud you kept going.",
    "You are worthy of rest, softness, and peace.",
    "You don’t have to have it all figured out to move forward.",
    "Your heart is big, your presence is needed, and your story isn’t over.",
    "You are allowed to start again today, gently and without shame.",
    "You are magnetic to the people and opportunities that are right for you.",
    "Your body, mind, and spirit are worthy of love and care.",
    "Even on your messy days, you are still a blessing to the world."
];

// Load affirmations from affirmations.txt (AJAX)
function loadAffirmations() {
    fetch("affirmations.txt")
        .then(response => response.text())
        .then(text => {
            const lines = text
                .split("\n")
                .map(line => line.trim())
                .filter(line => line.length > 0);

            if (lines.length > 0) {
                affirmations = lines;
            } else {
                affirmations = fallbackAffirmations;
            }
        })
        .catch(error => {
            console.error("Could not load affirmations.txt", error);
            affirmations = fallbackAffirmations;
        });
}

// Pick one random affirmation
function getRandomAffirmation() {
    if (affirmations.length === 0) {
        affirmations = fallbackAffirmations;
    }
    const index = Math.floor(Math.random() * affirmations.length);
    return affirmations[index];
}

// Update the stats section on the page
function updateStats() {
    const countSpan = document.getElementById("click-count");
    const timeSpan = document.getElementById("last-click-time");

    countSpan.textContent = clickCount;

    if (lastClickTime) {
        timeSpan.textContent = lastClickTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    } else {
        timeSpan.textContent = "—";
    }
}

// When the main button is clicked
function showNewAffirmation() {
    const affirmationText = document.getElementById("affirmation-text");
    const message = getRandomAffirmation();

    clickCount++;
    lastClickTime = new Date();

    // Soft fade animation
    affirmationText.classList.remove("show");
    affirmationText.classList.add("fade");

    setTimeout(() => {
        affirmationText.textContent = message;
        affirmationText.classList.remove("fade");
        affirmationText.classList.add("show");
    }, 200);

    updateStats();
}

// Reset the stats
function resetStats() {
    clickCount = 0;
    lastClickTime = null;
    updateStats();
}

// Set everything up when the page loads
document.addEventListener("DOMContentLoaded", function () {
    // Load affirmations from the text file
    loadAffirmations();

    // Button events
    document
        .getElementById("new-affirmation-btn")
        .addEventListener("click", showNewAffirmation);

    document
        .getElementById("reset-stats-btn")
        .addEventListener("click", resetStats);

    // Current year in the footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // Initial stats display
    updateStats();
});
