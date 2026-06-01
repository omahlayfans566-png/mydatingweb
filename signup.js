/**
 * Toggle Password Visibility for Signup
 */
function toggleSignupPasswordVisibility(fieldId) {
    const passwordInput = document.getElementById(fieldId);
    const toggleBtn = event.target;

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

/**
 * Check Password Strength
 */
function checkPasswordStrength(password) {
    let strength = 0;
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    // At least 6 characters
    if (password.length >= 6) strength++;
    // At least 8 characters
    if (password.length >= 8) strength++;
    // Contains uppercase letter
    if (/[A-Z]/.test(password)) strength++;
    // Contains lowercase letter
    if (/[a-z]/.test(password)) strength++;
    // Contains number
    if (/[0-9]/.test(password)) strength++;
    // Contains special character
    if (/[!@#$%^&*]/.test(password)) strength++;

    // Update strength bar
    let strengthPercentage = (strength / 6) * 100;
    strengthBar.style.setProperty('--width', strengthPercentage + '%');
    strengthBar.innerHTML = `<div style="width: ${strengthPercentage}%; height: 100%; background: ${getStrengthColor(strength)}; transition: all 0.3s ease;"></div>`;

    // Update strength text
    if (strength < 2) {
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#dc2626';
    } else if (strength < 4) {
        strengthText.textContent = 'Fair';
        strengthText.style.color = '#f97316';
    } else if (strength < 5) {
        strengthText.textContent = 'Good';
        strengthText.style.color = '#eab308';
    } else {
        strengthText.textContent = 'Strong';
        strengthText.style.color = '#22c55e';
    }
}

/**
 * Get Color Based on Strength
 */
function getStrengthColor(strength) {
    if (strength < 2) return '#dc2626';
    if (strength < 4) return '#f97316';
    if (strength < 5) return '#eab308';
    return '#22c55e';
}

/**
 * Validate Email Format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate Name (only letters and spaces)
 */
function isValidName(name) {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(name) && name.trim().length > 0;
}

/**
 * Clear All Error Messages
 */
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

/**
 * Display Error Message
 */
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Form Submission Handler
 */
document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();

    clearErrors();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const gender = document.getElementById('gender').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;

    let isValid = true;

    // Validate First Name
    if (!firstName) {
        showError('firstName', 'First name is required');
        isValid = false;
    } else if (!isValidName(firstName)) {
        showError('firstName', 'First name must contain only letters');
        isValid = false;
    } else if (firstName.length < 2) {
        showError('firstName', 'First name must be at least 2 characters');
        isValid = false;
    }

    // Validate Last Name
    if (!lastName) {
        showError('lastName', 'Last name is required');
        isValid = false;
    } else if (!isValidName(lastName)) {
        showError('lastName', 'Last name must contain only letters');
        isValid = false;
    } else if (lastName.length < 2) {
        showError('lastName', 'Last name must be at least 2 characters');
        isValid = false;
    }

    // Validate Email
    if (!email) {
        showError('signupEmail', 'Email address is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('signupEmail', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate Gender
    if (!gender) {
        showError('gender', 'Please select your gender');
        isValid = false;
    }

    // Validate Password
    if (!password) {
        showError('signupPassword', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('signupPassword', 'Password must be at least 6 characters');
        isValid = false;
    }

    // Validate Confirm Password
    if (!confirmPassword) {
        showError('confirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }

    // Validate Terms
    if (!terms) {
        showError('terms', 'You must agree to the terms and conditions');
        isValid = false;
    }

    if (isValid) {
        // Prepare user data
        const userData = {
            firstName,
            lastName,
            email,
            gender
        };

        console.log('Account created:', userData);
        alert('Account created successfully! (This is a demo)\n\nPlease sign in to continue.');

        // Redirect to login page
        window.location.href = 'login.html';
    }
});

/**
 * Monitor Password Input for Strength
 */
document.getElementById('signupPassword').addEventListener('input', function () {
    checkPasswordStrength(this.value);
});

/**
 * Prevent Form Submission on Enter in Password Confirm
 */
document.getElementById('confirmPassword').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('signupForm').dispatchEvent(new Event('submit'));
    }
});
