// Courses data with safe information
const coursesData = [
    {
        id: 1,
        title: "Web Development Bootcamp",
        description: "Learn full-stack web development from scratch with HTML, CSS, JavaScript, and modern frameworks.",
        category: "development",
        instructor: "Expert Instructor",
        instructorInitials: "EI",
        price: 89.99,
        originalPrice: 149.99,
        rating: 4.8,
        students: 12500,
        duration: "42 hours",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: true
    },
    {
        id: 2,
        title: "Data Science & Machine Learning",
        description: "Master data science with Python, pandas, NumPy, scikit-learn, and TensorFlow for machine learning.",
        category: "development",
        instructor: "Data Science Pro",
        instructorInitials: "DS",
        price: 99.99,
        originalPrice: 179.99,
        rating: 4.9,
        students: 8900,
        duration: "56 hours",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: true
    },
    {
        id: 3,
        title: "Digital Marketing Mastery",
        description: "Learn SEO, social media marketing, content marketing, email marketing, and Google Analytics.",
        category: "marketing",
        instructor: "Marketing Expert",
        instructorInitials: "ME",
        price: 79.99,
        originalPrice: 129.99,
        rating: 4.7,
        students: 11200,
        duration: "38 hours",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: true
    },
    {
        id: 4,
        title: "UI/UX Design Fundamentals",
        description: "Learn user interface and user experience design principles, wireframing, prototyping, and Figma.",
        category: "design",
        instructor: "Design Specialist",
        instructorInitials: "DS",
        price: 74.99,
        originalPrice: 119.99,
        rating: 4.6,
        students: 9500,
        duration: "34 hours",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: true
    },
    {
        id: 5,
        title: "Business Strategy & Leadership",
        description: "Develop strategic thinking, leadership skills, and business management techniques.",
        category: "business",
        instructor: "Business Coach",
        instructorInitials: "BC",
        price: 89.99,
        originalPrice: 139.99,
        rating: 4.8,
        students: 7600,
        duration: "40 hours",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: false
    },
    {
        id: 6,
        title: "Mobile App Development with Flutter",
        description: "Build cross-platform mobile apps for iOS and Android using Google's Flutter framework.",
        category: "development",
        instructor: "App Developer",
        instructorInitials: "AD",
        price: 84.99,
        originalPrice: 134.99,
        rating: 4.7,
        students: 6800,
        duration: "45 hours",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: false
    },
    {
        id: 7,
        title: "Graphic Design for Beginners",
        description: "Learn Adobe Photoshop, Illustrator, and InDesign for creating stunning visual designs.",
        category: "design",
        instructor: "Design Instructor",
        instructorInitials: "DI",
        price: 69.99,
        originalPrice: 109.99,
        rating: 4.5,
        students: 12300,
        duration: "36 hours",
        image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: false
    },
    {
        id: 8,
        title: "Financial Analysis & Investing",
        description: "Master financial analysis, stock market investing, and portfolio management strategies.",
        category: "business",
        instructor: "Finance Expert",
        instructorInitials: "FE",
        price: 94.99,
        originalPrice: 159.99,
        rating: 4.9,
        students: 5400,
        duration: "48 hours",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        featured: false
    }
];

// Function to render courses
function renderCourses(courses = coursesData) {
    const coursesContainer = document.getElementById('coursesContainer');
    
    if (!coursesContainer) return;
    
    // Clear container
    coursesContainer.innerHTML = '';
    
    // Create course cards
    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.setAttribute('data-category', course.category);
        
        // Format price
        const priceFormatted = course.price.toFixed(2);
        const originalPriceFormatted = course.originalPrice ? course.originalPrice.toFixed(2) : null;
        
        courseCard.innerHTML = `
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
            </div>
            <div class="course-content">
                <span class="course-category">${course.category.charAt(0).toUpperCase() + course.category.slice(1)}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                
                <div class="course-instructor">
                    <div class="instructor-avatar">${course.instructorInitials}</div>
                    <div class="instructor-info">
                        <h4>${course.instructor}</h4>
                        <p>Instructor</p>
                    </div>
                </div>
                
                <div class="course-footer">
                    <div class="course-rating">
                        <span class="rating-stars">
                            ${generateStarRating(course.rating)}
                        </span>
                        <span class="rating-value">${course.rating}</span>
                        <span class="rating-count">(${course.students.toLocaleString()})</span>
                    </div>
                    <div class="course-price">
                        $${priceFormatted}
                        ${originalPriceFormatted ? `<s>$${originalPriceFormatted}</s>` : ''}
                    </div>
                </div>
                
                <button class="btn btn-primary btn-block add-to-cart" onclick="addToCart(${course.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `;
        
        coursesContainer.appendChild(courseCard);
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Add course to cart
window.addToCart = function(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    
    if (!course) {
        console.error('Course not found');
        return;
    }
    
    let cart = getCart();
    
    // Check if course already in cart
    const existingItem = cart.find(item => item.id === courseId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: course.id,
            title: course.title,
            instructor: course.instructor,
            price: course.price,
            image: course.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showToast(`${course.title} added to cart!`);
};

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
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

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (!cartCount) return;
    
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
}

// Initialize courses when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
});