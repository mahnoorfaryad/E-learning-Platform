// DOM Elements
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const cartIcon = document.getElementById('cartIcon');
const closeCart = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const modalOverlay = document.getElementById('modalOverlay');
const exploreCoursesBtn = document.getElementById('exploreCoursesBtn');
const loadMoreCourses = document.getElementById('loadMoreCourses');
const browseCoursesBtn = document.getElementById('browseCoursesBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartCount = document.getElementById('cartCount');
const userProfile = document.getElementById('userProfile');
const contactForm = document.getElementById('contactForm');
const checkoutBtn = document.getElementById('checkoutBtn');
const subscribeBtn = document.getElementById('subscribeBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Toggle Mobile Menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        
        // Update active link
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Toggle Cart Sidebar
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Close cart when clicking outside
modalOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Show Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

// Show Signup Modal
signupBtn.addEventListener('click', () => {
    signupModal.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

// Close Modals
closeLoginModal.addEventListener('click', () => {
    loginModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

closeSignupModal.addEventListener('click', () => {
    signupModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Switch between Login and Signup modals
switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('hidden');
    signupModal.classList.remove('hidden');
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.classList.add('hidden');
    loginModal.classList.remove('hidden');
});

// Close modals when clicking on overlay
modalOverlay.addEventListener('click', () => {
    loginModal.classList.add('hidden');
    signupModal.classList.add('hidden');
    modalOverlay.classList.add('hidden');
    cartSidebar.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Scroll to courses section
exploreCoursesBtn.addEventListener('click', () => {
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

browseCoursesBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

// Filter courses
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Get filter value
        const filter = btn.getAttribute('data-filter');
        
        // Filter courses
        filterCourses(filter);
    });
});

// Filter courses function
function filterCourses(filter) {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Load more courses
loadMoreCourses.addEventListener('click', () => {
    showToast('Loading more courses...');
    
    // Simulate API call delay
    setTimeout(() => {
        showToast('More courses loaded successfully!');
    }, 1000);
});

// Update cart count
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
    
    // Update cart items in sidebar
    updateCartSidebar();
}

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Update cart sidebar
function updateCartSidebar() {
    const cart = getCart();
    const cartBody = document.getElementById('cartBody');
    const emptyCart = document.getElementById('emptyCart');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        emptyCart.classList.remove('hidden');
        cartBody.innerHTML = '';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    emptyCart.classList.add('hidden');
    
    // Calculate total
    let total = 0;
    
    // Generate cart items HTML
    let cartItemsHTML = '';
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        cartItemsHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-content">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-instructor">Instructor: ${item.instructor}</p>
                    <div class="cart-item-footer">
                        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartBody.innerHTML = cartItemsHTML;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Remove from cart
window.removeFromCart = function(courseId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== courseId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Course removed from cart');
};

// Checkout
checkoutBtn.addEventListener('click', () => {
    const cart = getCart();
    
    if (cart.length === 0) {
        showToast('Your cart is empty', 'warning');
        return;
    }
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        showToast('Please login to checkout', 'warning');
        loginModal.classList.remove('hidden');
        modalOverlay.classList.remove('hidden');
        cartSidebar.classList.remove('open');
        return;
    }
    
    // In a real app, this would redirect to checkout page
    showToast('Redirecting to checkout...');
    
    // Simulate checkout process
    setTimeout(() => {
        // Clear cart
        localStorage.removeItem('cart');
        updateCartCount();
        cartSidebar.classList.remove('open');
        showToast('Checkout completed successfully!');
    }, 1500);
});

// Show toast notification
function showToast(message, type = 'success') {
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

// Contact form validation and submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Clear previous errors
        document.getElementById('nameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('subjectError').textContent = '';
        document.getElementById('messageError').textContent = '';
        
        let isValid = true;
        
        // Validate name
        if (!name) {
            document.getElementById('nameError').textContent = 'Name is required';
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email';
            isValid = false;
        }
        
        // Validate subject
        if (!subject) {
            document.getElementById('subjectError').textContent = 'Subject is required';
            isValid = false;
        }
        
        // Validate message
        if (!message) {
            document.getElementById('messageError').textContent = 'Message is required';
            isValid = false;
        } else if (message.length < 10) {
            document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
            isValid = false;
        }
        
        if (isValid) {
            showToast('Message sent successfully! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Newsletter subscription
subscribeBtn.addEventListener('click', () => {
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value.trim();
    
    if (!email) {
        showToast('Please enter your email address', 'warning');
        emailInput.focus();
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'warning');
        emailInput.focus();
        return;
    }
    
    showToast('Thank you for subscribing to our newsletter!');
    emailInput.value = '';
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    console.log('LearnHub Platform Initialized');
    
    // Initialize cart count
    updateCartCount();
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userName = localStorage.getItem('userName');
    
    if (isLoggedIn && userName) {
        // Update user profile
        const userProfile = document.getElementById('userProfile');
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const userAvatar = document.getElementById('userAvatar');
        const userNameElement = document.getElementById('userName');
        
        if (userProfile && loginBtn && signupBtn && userAvatar && userNameElement) {
            userProfile.classList.remove('hidden');
            loginBtn.classList.add('hidden');
            signupBtn.classList.add('hidden');
            userNameElement.textContent = userName;
            userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=4A6FA5&color=fff&size=36`;
        }
    }
    
    // Add scroll effect to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            document.querySelector('.header').classList.add('scrolled');
        } else {
            document.querySelector('.header').classList.remove('scrolled');
        }
    });
    
    // Load courses
    if (typeof renderCourses === 'function') {
        renderCourses();
    }
});

// Try for Free button
const tryFreeBtn = document.getElementById('tryFreeBtn');
if (tryFreeBtn) {
    tryFreeBtn.addEventListener('click', () => {
        signupModal.classList.remove('hidden');
        modalOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
}