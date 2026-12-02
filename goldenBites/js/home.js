// Check if this is a page refresh and show loading screen
window.addEventListener('beforeunload', function() {
    // Store that we're navigating away
    sessionStorage.setItem('showLoading', 'true');
});

// Check if we should show loading screen
if (sessionStorage.getItem('showLoading') === 'true') {
    sessionStorage.removeItem('showLoading');
    // Show loading screen for 2 seconds then redirect to main content
    setTimeout(function() {
        // Remove loading overlay if it exists
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }, 2000);
}
