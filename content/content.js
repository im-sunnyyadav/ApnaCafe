console.log("Content script loaded");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action !== "fillForm") return;

    chrome.storage.local.get(["profile"], (result) => {

        const profile = result.profile;

        if (!profile) {
            alert("No profile found.");
            return;
        }

        fillAllFields(profile);

    });

});