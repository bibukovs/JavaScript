function validateForm(formData) {
    const result = validateFormByFields(formData);

    return {
        isValid: result.isValid,
        errors: Object.values(result.errors).flat(),
    };
}

function validateFormByFields(formData) {
    const { name = "", email = "", age, password = "", address = {} } = formData;
    const { country = "", city = "" } = address;
    const errors = {};

    function addError(field, message) {
        if (!errors[field]) {
            errors[field] = [];
        }
        errors[field].push(message);
    }

    if (name.trim() === "") {
        addError("name", "Name is required");
    }
    if (name.trim().length < 2) {
        addError("name", "Name must contain at least 2 characters");
    }

    if (email.trim() === "") {
        addError("email", "Email is required");
    }
    if (!email.includes("@")) {
        addError("email", "Email must contain @");
    }

    if (!(age >= 18)) {
        addError("age", "Age must be at least 18");
    } else if (age > 150) {
        addError("age", "Age must be at most 150");
    }

    if (password.length < 8) {
        addError("password", "Password must contain at least 8 characters");
    }

    if (country.trim() === "") {
        addError("country", "Country is required");
    }
    if (city.trim() === "") {
        addError("city", "City is required");
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors: errors,
    };
}