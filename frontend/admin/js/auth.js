document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // In a real application, you would validate credentials with a backend.
            // For this demo, we'll just simulate a successful login.
            sessionStorage.setItem('isAdminLoggedIn', 'true');
            alert('Login successful! Redirecting to dashboard...');
            window.location.href = 'index.html';
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            // In a real application, you would send registration data to a backend
            alert('Registration successful! Redirecting to login page...');
            window.location.href = 'login.html';
        });
    }
});
