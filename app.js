// Main application initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log('LearnHub E-Learning Platform initialized');
    
    // Preload data if needed
    preloadData();
    
    // Set up event listeners for dynamic elements
    setupEventListeners();
    
    // Initialize any third-party libraries or components
    initializeComponents();
});

// Preload any necessary data
function preloadData() {
    // Check if users exist in localStorage, if not create sample users
    if (!localStorage.getItem('users')) {
        const sampleUsers = [
            {
                id: 1,
                name: "John Doe",
                email: "john@example.com",
                password: "Password123!",
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                name: "Jane Smith",
                email: "jane@example.com",
                password: "Password123!",
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(sampleUsers));
    }
    
    // Check if cart exists in localStorage, if not initialize empty cart
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
}

// Set up additional event listeners
function setupEventListeners() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // ESC key closes modals and cart
        if (e.key === 'Escape') {
            closeAllModals();
        }
        
        // Ctrl/Cmd + K focuses on search (if we had search functionality)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Focus on search input if it exists
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        const userProfile = document.getElementById('userProfile');
        const userDropdown = document.querySelector('.user-dropdown');
        
        if (userProfile && userDropdown && 
            !userProfile.contains(e.target) && 
            userDropdown.style.opacity === '1') {
            userDropdown.style.opacity = '0';
            userDropdown.style.visibility = 'hidden';
        }
    });
}

// Initialize components
function initializeComponents() {
    // Initialize any carousels, sliders, etc.
    // For now, we'll just log that components are initialized
    console.log('Components initialized');
}

// Close all modals and sidebars
function closeAllModals() {
    // Close modals
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (loginModal) loginModal.classList.add('hidden');
    if (signupModal) signupModal.classList.add('hidden');
    if (modalOverlay) modalOverlay.classList.add('hidden');
    
    // Close cart sidebar
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) cartSidebar.classList.remove('open');
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Utility function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Export utility functions for use in other modules
window.appUtils = {
    formatCurrency,
    formatDate,
    closeAllModals
};