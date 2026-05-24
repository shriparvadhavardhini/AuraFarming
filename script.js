// Show popup notification
function showPopup(message) {
    const popup = document.createElement('div');
    popup.className = 'popup-notification';
    popup.textContent = message;
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(popup);
        }, 300);
    }, 2000);
}

// Add item to cart
function addToCart(productName, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    cart.push({
        id: Date.now(),
        name: productName,
        price: price,
        quantity: 1
    });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartIcon();
    showPopup('Added to cart.');
}

// Update cart icon with item count
function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
        cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartIcon();
    createCartIcon();
});

// Create cart icon
function createCartIcon() {
    if (document.querySelector('.cart-icon')) return;
    
    const cartContainer = document.createElement('div');
    cartContainer.className = 'cart-icon';
    cartContainer.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <div class="cart-count">0</div>
    `;
    cartContainer.onclick = () => window.location.href = 'cart.html';
    document.body.appendChild(cartContainer);
    updateCartIcon();
}

// Remove item from cart
function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartIcon();
    loadCart();
}

// Load cart items
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.querySelector('.cart-items');
    const totalElement = document.querySelector('.cart-total');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        if (totalElement) totalElement.textContent = '₹0';
        return;
    }
    
    let total = 0;
    cartContainer.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');
    
    if (totalElement) totalElement.textContent = `₹${total}`;
}

// Proceed to checkout
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Clear the cart
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartIcon();
    
    // Show success page
    document.body.innerHTML = `
        <div class="success-page">
            <h1>ORDER PLACED ✅</h1>
            <p>Your order has been placed successfully!</p>
            <h2>Thank you for your purchase</h2>
            <button onclick="goBackToHome()">Continue Shopping</button>
        </div>
    `;
}

// Go back to home
function goBackToHome() {
    window.location.href = 'index.html';
}