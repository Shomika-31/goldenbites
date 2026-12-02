// Cart page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart count
    updateCartCount();
    
    // Display cart items
    displayCartItems();
    
    // Update totals
    updateCartTotals();
});

// Update cart totals for cart page
function updateCartTotals() {
    const subtotal = getCartTotal();
    const deliveryFee = 100;
    const total = subtotal + deliveryFee;
    
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `Rs ${subtotal}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `Rs ${total}`;
    }
}

// Display cart items for cart page
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartItemsSidebar = document.getElementById('cart-items-sidebar');
    const cartTotalSidebar = document.getElementById('cart-total-sidebar');
    
    if (cart.length === 0) {
        const emptyMessage = '<p class="empty-cart">Your cart is empty</p>';
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = emptyMessage;
        }
        if (cartItemsSidebar) {
            cartItemsSidebar.innerHTML = emptyMessage;
        }
        if (cartTotalSidebar) {
            cartTotalSidebar.textContent = 'Rs 0';
        }
        return;
    }
    
    let total = 0;
    
    // Update main cart page
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">Rs ${item.price}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    // Update sidebar
    if (cartItemsSidebar) {
        cartItemsSidebar.innerHTML = '';
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">Rs ${item.price}</span>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsSidebar.appendChild(cartItem);
        });
    }
    
    // Update sidebar total
    if (cartTotalSidebar) {
        cartTotalSidebar.textContent = `Rs ${total}`;
    }
    
    // Update totals for cart page
    updateCartTotals();
}

// Clear cart function
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
    showNotification('Cart cleared!');
}
