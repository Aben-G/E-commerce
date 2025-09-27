// This script checks if the user is logged in. If not, it redirects to the login page.

(function() {
    const isLoggedIn = sessionStorage.getItem('isAdminLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();

    if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== 'register.html') {
        // If not logged in and not on login/register page, redirect to login
        window.location.href = 'login.html';
    }
})();
