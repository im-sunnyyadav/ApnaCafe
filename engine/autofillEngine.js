function fillField(fieldKey, value) {

    fillField("fullName", profile.personal.fullName);
fillField("fatherName", profile.personal.fatherName);
fillField("email", profile.personal.email);
}
function fillAllFields(profile) {

    const fullNameInput = findInput("fullName");

if (fullNameInput) {
    fullNameInput.value = profile.personal.fullName;
}

    document.getElementById("fatherName").value =
        profile.personal.fatherName;

    document.getElementById("email").value =
        profile.personal.email;

}