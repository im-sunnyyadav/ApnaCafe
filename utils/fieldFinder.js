function findInputByLabel(possibleLabels) {

    const labels = document.querySelectorAll("label");

    for (const label of labels) {

        const labelText = label.textContent.trim().toLowerCase();

        for (const possibleLabel of possibleLabels) {

            if (labelText.includes(possibleLabel.toLowerCase())) {

                const forId = label.getAttribute("for");

                if (forId) {
                    return document.getElementById(forId);
                }

                let element = label.nextElementSibling;

while (element) {

    if (element.tagName === "INPUT") {
        return element;
    }

    element = element.nextElementSibling;
}

            }

        }

    }

    return null;
}
function findInput(fieldKey) {
    console.log(fieldKey);
console.log(FIELD_MAPPINGS[fieldKey]);
    const possibleLabels = FIELD_MAPPINGS[fieldKey];

    if (!possibleLabels) {
        return null;
    }

    let input = findInputByLabel(possibleLabels);

if (input) {
    return input;
}

input = findByPlaceholder(possibleLabels);

if (input) {
    return input;
}

return null;
}