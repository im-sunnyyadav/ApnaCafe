function findByPlaceholder(possibleLabels) {

    const inputs = document.querySelectorAll("input, textarea");

    for (const input of inputs) {

        const placeholder = (input.placeholder || "").toLowerCase();

        for (const label of possibleLabels) {

            if (placeholder.includes(label.toLowerCase())) {
                return input;
            }

        }
    }

    return null;
}