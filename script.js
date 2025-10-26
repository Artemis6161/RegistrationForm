// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
    
    // Get references to the form and input elements
    const form = document.getElementById("registrationForm");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const phone = document.getElementById("phone");
    
    // Get references to the error message containers
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");
    const phoneError = document.getElementById("phone-error");
    const genderError = document.getElementById("gender-error");

    // Add a submit event listener to the form
    form.addEventListener("submit", (event) => {
        // Prevent the form from submitting the traditional way
        event.preventDefault();

        // Validate the form inputs
        const isValid = validateForm();

        if (isValid) {
            // If the form is valid, show a success message (or submit data to a server)
            alert("Registration successful!");
            form.reset(); // Clear the form
        }
    });

    function validateForm() {
        let isValid = true;
        
        // Reset all error messages
        resetErrors();

        // --- Name Validation ---
        if (name.value.trim() === "") {
            showError(nameError, "Name is required.");
            isValid = false;
        }

        // --- Email Validation ---
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === "") {
            showError(emailError, "Email is required.");
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError(emailError, "Please enter a valid email address.");
            isValid = false;
        }

        // --- Password Strength Validation ---
        // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
        const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
        if (password.value.trim() === "") {
            showError(passwordError, "Password is required.");
            isValid = false;
        } else if (password.value.length < 8) {
            showError(passwordError, "Password must be at least 8 characters long.");
            isValid = false;
        } else if (!passwordRegex.test(password.value)) {
            showError(passwordError, "Password must contain at least one number, one uppercase, and one lowercase letter.");
            isValid = false;
        }

        // --- Phone Number Validation (Simple 10-digit check) ---
        const phoneRegex = /^\d{10}$/;
        if (phone.value.trim() !== "" && !phoneRegex.test(phone.value.trim())) {
            showError(phoneError, "Please enter a valid 10-digit phone number.");
            isValid = false;
        }

        // --- Gender Validation ---
        const genderSelected = document.querySelector('input[name="gender"]:checked');
        if (!genderSelected) {
            showError(genderError, "Please select your gender.");
            isValid = false;
        }

        return isValid;
    }

    // Function to display an error message
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
    }

    // Function to reset all error messages
    function resetErrors() {
        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        phoneError.textContent = "";
        genderError.textContent = "";

        nameError.style.display = "none";
        emailError.style.display = "none";
        passwordError.style.display = "none";
        phoneError.style.display = "none";
        genderError.style.display = "none";
    }
});