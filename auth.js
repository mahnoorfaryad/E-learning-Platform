// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const logoutBtn = document.getElementById('logoutBtn');

// Initialize authentication state on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
});

// Check authentication status
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userName = localStorage.getItem('userName');
    
    if (isLoggedIn && userName) {
        updateAuthUI(userName);
    } else {
        // Create default admin account if no users exist
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.length === 0) {
            const defaultUser = {
                id: 1,
                name: "Demo User",
                email: "demo@learnhub.com",
                password: "demo123",
                createdAt: new Date().toISOString(),
                courses: []
            };
            users.push(defaultUser);
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
}

// Login form submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form elements
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        const emailError = document.getElementById('loginEmailError');
        const passwordError = document.getElementById('loginPasswordError');
        
        // Clear previous errors
        emailError.textContent = '';
        passwordError.textContent = '';
        
        let isValid = true;
        
        // Validate email
        if (!email) {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            emailError.textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            passwordError.textContent = 'Password is required';
            isValid = false;
        }
        
        if (isValid) {
            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Find user with matching email
            const user = users.find(u => u.email === email);
            
            if (user && user.password === password) {
                // Login successful
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', user.name);
                localStorage.setItem('userEmail', user.email);
                
                // Show success message
                showToast('Login successful! Welcome back.');
                
                // Close modal after delay
                setTimeout(() => {
                    document.getElementById('loginModal').classList.add('hidden');
                    document.getElementById('modalOverlay').classList.add('hidden');
                    document.body.style.overflow = 'auto';
                    
                    // Update UI
                    updateAuthUI(user.name);
                    
                    // Reset form
                    loginForm.reset();
                }, 1500);
            } else {
                // Login failed
                showToast('Invalid email or password. Please try again.', 'error');
                passwordError.textContent = 'Invalid email or password';
            }
        }
    });
}

// Signup form submission
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form elements
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value.trim();
        const confirmPassword = document.getElementById('signupConfirmPassword').value.trim();
        const nameError = document.getElementById('signupNameError');
        const emailError = document.getElementById('signupEmailError');
        const passwordError = document.getElementById('signupPasswordError');
        const confirmPasswordError = document.getElementById('signupConfirmPasswordError');
        
        // Clear previous errors
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';
        
        let isValid = true;
        
        // Validate name
        if (!name) {
            nameError.textContent = 'Name is required';
            isValid = false;
        } else if (name.length < 2) {
            nameError.textContent = 'Name must be at least 2 characters';
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            emailError.textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            passwordError.textContent = 'Password is required';
            isValid = false;
        } else if (password.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters';
            isValid = false;
        }
        
        // Validate confirm password
        if (!confirmPassword) {
            confirmPasswordError.textContent = 'Please confirm your password';
            isValid = false;
        } else if (password !== confirmPassword) {
            confirmPasswordError.textContent = 'Passwords do not match';
            isValid = false;
        }
        
        if (isValid) {
            // Get existing users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if user already exists
            const existingUser = users.find(u => u.email === email);
            
            if (existingUser) {
                showToast('An account with this email already exists.', 'warning');
                emailError.textContent = 'Email already registered';
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password,
                createdAt: new Date().toISOString(),
                courses: []
            };
            
            // Add to users array
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Auto login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            
            // Show success message
            showToast('Account created successfully! Welcome to LearnHub.');
            
            // Close modal after delay
            setTimeout(() => {
                document.getElementById('signupModal').classList.add('hidden');
                document.getElementById('modalOverlay').classList.add('hidden');
                document.body.style.overflow = 'auto';
                
                // Update UI
                updateAuthUI(name);
                
                // Reset form
                signupForm.reset();
            }, 1500);
        }
    });
}

// Update UI after authentication
function updateAuthUI(userName) {
    const userProfile = document.getElementById('userProfile');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userAvatar = document.getElementById('userAvatar');
    const userNameElement = document.getElementById('userName');
    
    if (userProfile && loginBtn && signupBtn && userAvatar && userNameElement) {
        // Update user profile
        userNameElement.textContent = userName;
        userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=4A6FA5&color=fff&size=36`;
        
        // Show user profile, hide login/signup buttons
        userProfile.classList.remove('hidden');
        loginBtn.classList.add('hidden');
        signupBtn.classList.add('hidden');
    }
}

// Logout functionality
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Clear user data
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        
        // Update UI
        const userProfile = document.getElementById('userProfile');
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        
        if (userProfile && loginBtn && signupBtn) {
            userProfile.classList.add('hidden');
            loginBtn.classList.remove('hidden');
            signupBtn.classList.remove('hidden');
        }
        
        // Show message
        showToast('Logged out successfully');
        
        // Close dropdown
        const dropdown = document.querySelector('.user-dropdown');
        if (dropdown) {
            dropdown.style.opacity = '0';
            dropdown.style.visibility = 'hidden';
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;
    
    toastMessage.textContent = message;
    
    // Set color based on type
    if (type === 'warning') {
        toast.style.backgroundColor = '#FF9800';
    } else if (type === 'error') {
        toast.style.backgroundColor = '#F44336';
    } else {
        toast.style.backgroundColor = '#4CAF50';
    }
    
    toast.classList.add('show');
    toast.classList.remove('hidden');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 3000);
}