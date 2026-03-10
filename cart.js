// Cart functionality is integrated into script.js
// This file can be used for additional cart-specific functions if needed

// Function to clear cart
function clearCart() {
    localStorage.removeItem('cart');
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
    if (typeof showToast === 'function') {
        showToast('Cart cleared successfully');
    }
}

// Function to get cart total
function getCartTotal() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Function to get cart item count
function getCartItemCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Function to update cart item quantity
function updateCartItemQuantity(courseId, quantity) {
    if (quantity < 1) {
        if (typeof removeFromCart === 'function') {
            removeFromCart(courseId);
        }
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemIndex = cart.findIndex(item => item.id === courseId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }
    }
}

// Function to check if a course is in cart
function isInCart(courseId) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.some(item => item.id === courseId);
}

// Export functions for use in other modules
window.cartFunctions = {
    clearCart,
    getCartTotal,
    getCartItemCount,
    updateCartItemQuantity,
    isInCart
};