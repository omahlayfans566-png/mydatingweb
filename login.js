/**
 * Toggle Password Visibility
 */
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

/**
 * Validate Email Format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Clear Error Messages
 */
function clearErrors() {
    document.getElementById('emailError').textContent = '';
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('passwordError').textContent = '';
    document.getElementById('passwordError').style.display = 'none';
}

/**
 * Display Error Message
 */
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

/**
 * Form Submission Handler
 */
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    clearErrors();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    let isValid = true;

    // Validate Email
    if (!email) {
        showError('email', 'Email address is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate Password
    if (!password) {
        showError('password', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    }

    if (isValid) {
        // Get remember me checkbox status
        const rememberMe = document.getElementById('rememberMe').checked;

        // Store email if remember me is checked
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }

        // Simulate login (replace with actual backend call)
        console.log('Login attempt:', { email, rememberMe });
        alert('Login successful! (This is a demo)');

        // Redirect to dashboard or home
        // window.location.href = 'dashboard.html';
    }
});

/**
 * Load Remembered Email on Page Load
 */
window.addEventListener('DOMContentLoaded', function () {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});
