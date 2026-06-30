const registrationForm = document.getElementById("registrationForm");
const formFields = registrationForm.querySelectorAll('input:not([type="radio"])');
const terms = document.getElementById("terms");


const validationSchema = {
    name: {
        required: {
            value: true,
            message: "Name is required"
        },
        minLength: {
            value: 2,
            message: "Name must be at least 2 characters"
        }
    },
    email: {
        required: {
            value: true,
            message: "Email is required"
        },
        pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email address"
        }
    },
    number: {
        required: {
            value: true,
            message: "Phone number is required"
        },
        minLength: {
            value: 10,
            message: "Phone number must be 10 digits"
        },
        maxLength: {
            value: 10,
            message: "Phone number must not exceed 10 digits"
        },
        pattern: {
            value: /^[0-9]{10}$/,
            message: "Enter a valid 10-digit phone number"
        }
    },
    password: {

        required: {
            value: true,
            message: "Password is required"
        },
        minLength: {
            value: 8,
            message: "Password must be at least 8 characters"
        },
        maxLength: {
            value: 10,
            message: "Password must not exceed 10 characters"
        },
        pattern: {
            value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/,
            message: "Password must contain at least one letter, one number and one special character."
        }
    },
    terms: {
        required: {
            value: true,
            message: "Accept Terms"
        }
    }

};

registrationForm.addEventListener("submit", handleSubmit);
function handleSubmit(e) {

    e.preventDefault();

    const isValid = formValidate();

    if (!isValid) {
        return;
    }

    alert("Registration Successful!");

    registrationForm.reset();

    // Redirect to Dashboard
    window.location.href = "dashboard.html";
}

function formValidate() {
    let isFormValid = true;

    formFields.forEach((field) => {
        const value = field.value.trim();
        const name = field.getAttribute("name");

        if (!name) return;

        const { isValid, message } = fieldValidate(name, value);
        if (!isValid) isFormValid = false;

        handleFieldUI(field, isValid, message);
    })

    return isFormValid;

}

function fieldValidate(name, value) {
    const rules = validationSchema[name];

    if (!rules) return;

    if (rules?.required?.value && !value) return { isValid: false, message: rules.required.message };

    if (rules?.minLength?.value && rules.minLength.value > value.length) return { isValid: false, message: rules.minLength.message };

    if (rules?.pattern?.value && !rules.pattern.value.test(value)) return { isValid: false, message: rules.pattern.message };

    if (rules?.min?.value && rules.min.value > value) return { isValid: false, message: rules.min.message };

    if (rules?.maxLength?.value && value.length > rules.maxLength.value) return { isValid: false, message: rules.maxLength.message };

return { isValid: true, message: "" };
}

function handleFieldUI(field, isValid, message) {
    //  const fieldGroup = field.parentElement;
    const fieldGroup = field.closest("div");
    field.classList.remove("is-invalid", "is-valid");
    field.classList.add(!isValid ? "is-invalid" : "is-valid");

    const oldFeedback = fieldGroup.querySelector(
        ".invalid-feedback, .valid-feedback"
    );

    if (oldFeedback) {
        oldFeedback.remove();
    }

    if (!isValid) {
    fieldGroup.insertAdjacentHTML(
        "beforeend",
        `<div class="invalid-feedback d-block">
            ${message}
        </div>`
    );
}
  
}