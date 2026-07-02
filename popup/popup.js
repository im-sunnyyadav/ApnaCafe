const nameInput = document.getElementById("name");
const fatherNameInput = document.getElementById("fatherName");
const emailInput = document.getElementById("email");

const saveBtn = document.getElementById("saveBtn");
const fillBtn = document.getElementById("fillBtn");

// Load saved data when popup opens
document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.local.get(["profile"], (result) => {

        if (!result.profile) return;

        nameInput.value = result.profile.personal?.fullName || "";
        fatherNameInput.value = result.profile.personal?.fatherName || "";
        emailInput.value = result.profile.personal?.email || "";

    });
});

// Save data
saveBtn.addEventListener("click", () => {

    const profile = {
    personal: {
        fullName: nameInput.value,
        fatherName: fatherNameInput.value,
        email: emailInput.value
    },

    education: {},

    documents: {},

    preferences: {}
};

    chrome.storage.local.set({ profile }, () => {
        alert("Profile saved!");
    });

});

// Existing Fill Form button
fillBtn.addEventListener("click", async () => {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(tab.id, {
        action: "fillForm"
    });

});