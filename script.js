// --- FEATURE 1: AUTO FORMAT NAMES (Real-time & No Numbers) ---
const nameInputs = [
    document.getElementById("firstName"),
    document.getElementById("middleName"),
    document.getElementById("lastName")
];

nameInputs.forEach(input => {
    if (input) {
        input.addEventListener('input', function() {
            const start = this.selectionStart;
            const end = this.selectionEnd;

            // 1. Remove any numbers immediately
            let cleanedText = this.value.replace(/[0-9]/g, '');

            // 2. Capitalize the first letter of any word
            cleanedText = cleanedText.replace(/\b\w/g, char => char.toUpperCase());

            // Apply the final clean text
            this.value = cleanedText;

            // Restore cursor position so it doesn't jump to the end
            this.setSelectionRange(start, end);
        });
    }
});

// --- NEW FEATURE 2: PASSWORD STRENGTH METER (Real-time) ---
const passwordInput = document.getElementById("password");
const meterBar = document.getElementById("meter-bar");       // Requires a div with this ID in HTML
const strengthText = document.getElementById("strength-text"); // Requires a div with this ID in HTML

if (passwordInput) {
    passwordInput.addEventListener('input', function() {
        const val = this.value;
        let score = 0;

        // Calculate score based on your existing regex rules
        if (val.length >= 8) score++;                  // Min 8 chars
        if (/[A-Z]/.test(val)) score++;                // 1 uppercase
        if (/[0-9]/.test(val)) score++;                // 1 number
        if (/[^A-Za-z0-9]/.test(val)) score++;         // 1 special char

        // Reset if empty
        if (val.length === 0) {
            if (meterBar) { meterBar.style.width = '0%'; }
            if (strengthText) { strengthText.textContent = ''; }
            return;
        }

        // Update visuals based on score
        if (score <= 2) {
            if (meterBar) { meterBar.style.width = '33%'; meterBar.style.backgroundColor = '#ff4d4d'; } // Red
            if (strengthText) { strengthText.textContent = 'Weak'; strengthText.style.color = '#ff4d4d'; }
        } else if (score === 3) {
            if (meterBar) { meterBar.style.width = '66%'; meterBar.style.backgroundColor = '#ffa500'; } // Orange
            if (strengthText) { strengthText.textContent = 'Medium'; strengthText.style.color = '#ffa500'; }
        } else if (score === 4) {
            if (meterBar) { meterBar.style.width = '100%'; meterBar.style.backgroundColor = '#2ecc71'; } // Green
            if (strengthText) { strengthText.textContent = 'Strong'; strengthText.style.color = '#2ecc71'; }
        }
    });
}

// --- YOUR EXISTING SUBMIT VALIDATION ---
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    // Inputs
    const firstName = document.getElementById("firstName");
    const middleName = document.getElementById("middleName");
    const lastName = document.getElementById("lastName");
    const course = document.getElementById("course");
    const password = document.getElementById("password");
    const gender = document.getElementsByName("gender");
    const terms = document.getElementById("terms");

    // Regex
    const nameRegex = /^[A-Za-z]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    // Clear errors
    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    // First Name
    if (!nameRegex.test(firstName.value)) {
        showError(firstName, "Only letters allowed");
        isValid = false;
    }

    // Middle Name (optional)
    if (middleName.value && !nameRegex.test(middleName.value)) {
        showError(middleName, "Only letters allowed");
        isValid = false;
    }

    // Last Name
    if (!nameRegex.test(lastName.value)) {
        showError(lastName, "Only letters allowed");
        isValid = false;
    }

    // Course
    if (course.value === "") {
        showError(course, "Please select a course");
        isValid = false;
    }

    // Password
    if (!passwordRegex.test(password.value)) {
        showError(password, "Min 8 chars, 1 uppercase, 1 number, 1 special char");
        isValid = false;
    }

    // Gender
    let genderSelected = false;
    gender.forEach(g => {
        if (g.checked) genderSelected = true;
    });

    if (!genderSelected) {
        showError(gender[0], "Select gender");
        isValid = false;
    }

    // Terms
    if (!terms.checked) {
        showError(terms, "You must accept terms");
        isValid = false;
    }

    // Success
    if (isValid) {
        alert("Registration Successful ");
        form.reset();
        
        // Reset password meter on successful submit
        if (meterBar) meterBar.style.width = '0%';
        if (strengthText) strengthText.textContent = '';
    }
});

// Error function
function showError(input, message) {
    const formGroup = input.closest(".form-group");
    if (formGroup) {
        const errorEl = formGroup.querySelector(".error");
        if (errorEl) errorEl.textContent = message;
    }
}