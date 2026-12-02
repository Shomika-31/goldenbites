// Static food data for Golden Bites
const defaultFoodData = [
    {
        id: 1,
        name: "Classic Burger",
        price: 1200,
        category: "Burgers",
        image: "https://www.foodandwine.com/thmb/DI29Houjc_ccAtFKly0BbVsusHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg",
        description: "Juicy beef patty with fresh lettuce, tomato, and special sauce",
        stock: 50
    },
    {
        id: 2,
        name: "Cheese Pizza",
        price: 1800,
        category: "Pizza",
        image: "https://i.pinimg.com/1200x/eb/94/dd/eb94ddb5aaf810af4be1c7b2545484f4.jpg",
        description: "Classic Margherita with mozzarella cheese and fresh basil",
        stock: 30
    },
    {
        id: 3,
        name: "Veggie Burger",
        price: 1000,
        category: "Burgers",
        image: "https://images.immediate.co.uk/production/volatile/sites/30/2020/10/Secret-Veg-Cheeseburgers-c981dd6.jpg",
        description: "Plant-based patty with avocado, cucumber, and vegan mayo",
        stock: 45
    },
    {
        id: 4,
        name: "Pepperoni Pizza",
        price: 2000,
        category: "Pizza",
        image: "https://static.wixstatic.com/media/597497_39dfa709d3d845eeaf43eb692e93b31b~mv2.jpg/v1/fill/w_6240,h_4160,al_c,q_90/Pepperoni%20Pizza_1_compressed.jpg",
        description: "Tomato sauce, mozzarella, and spicy pepperoni slices",
        stock: 40
    },
    {
        id: 5,
        name: "Margherita Pizza",
        price: 1600,
        category: "Pizza",
        image: "https://grandecheese.com/wp-content/uploads/2025/02/Margherita-Pizza-deck-oven.jpg.webp",
        description: "Fresh mozzarella, tomatoes, and basil on thin crust",
        stock: 60
    },
    {
        id: 6,
        name: "Double Cheeseburger",
        price: 1500,
        category: "Burgers",
        image: "https://www.lamanna.com.au/wp-content/uploads/2025/05/LaManna-double-cheeseburger-recipe.jpg",
        description: "Double beef patties with extra cheese and crispy bacon",
        stock: 50
    },
    {
        id: 7,
        name: "Chocolate Brownie",
        price: 600,
        category: "Desserts",
        image: "https://media.istockphoto.com/id/514998178/photo/chocolate-brownie-with-vanilla-ice-cream-nuts-and-mint.jpg?s=612x612&w=0&k=20&c=oG2vktnHxa4tDuGmnoAIbjRsx2uD_9jpvgUGTyytdfs=",
        description: "Rich chocolate brownie with vanilla ice cream",
        stock: 20
    },
    {
        id: 8,
        name: "Cheesecake",
        price: 800,
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format&fit=crop&q=60",
        description: "Creamy cheesecake with berry compote",
        stock: 25
    },
    {
        id: 9,
        name: "Fresh Lemonade",
        price: 400,
        category: "Drinks",
        image: "https://thumbs.dreamstime.com/b/homemade-lemonade-mixing-fresh-squeezed-lemons-vibrant-mint-leaves-chilling-crystal-clear-ice-representing-summertime-cool-395372943.jpg",
        description: "Freshly squeezed lemonade with mint leaves",
        stock: 100
    },
    {
        id: 10,
        name: "Iced Coffee",
        price: 500,
        category: "Drinks",
        image: "https://globemilk.com/wp-content/uploads/2023/09/AdobeStock_316014817.jpeg",
        description: "Cold brew coffee with milk and ice",
        stock: 80
    },
    {
        id: 11,
        name: "Caesar Salad",
        price: 900,
        category: "Desserts",
        image: "https://i.pinimg.com/1200x/58/4f/43/584f430dd54f19fd2a36e1391fcf7507.jpg",
        description: "Crisp romaine lettuce with parmesan and croutons",
        stock: 15
    },
    {
        id: 12,
        name: "Coca Cola",
        price: 300,
        category: "Drinks",
        image: "https://images.stockcake.com/public/b/a/5/ba51f1c9-d63f-47b9-a3fd-25b49672129c_large/coca-cola-pouring-moment-stockcake.jpg",
        description: "Classic cola drink, 350ml ",
        stock: 150
    }
];

const stored = JSON.parse(localStorage.getItem('adminProducts'));
if (!stored || stored.length < 12 || localStorage.getItem('resetProducts')) {
    localStorage.setItem('adminProducts', JSON.stringify(defaultFoodData));
    localStorage.removeItem('resetProducts');
}
let foodData = JSON.parse(localStorage.getItem('adminProducts'));

// Cart management functions
let cart = [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Add item to cart
function addToCart(itemId) {
    const item = foodData.find(food => food.id === itemId);
    if (item) {
        const existingItem = cart.find(cartItem => cartItem.id === itemId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }
        saveCart();
        updateCartUI();
        showNotification(`${item.name} added to cart!`);
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
}

// Update item quantity
function updateQuantity(itemId, newQuantity) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartUI();
        }
    }
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    showNotification('Cart cleared!');
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Get cart items
function getCartItems() {
    return cart;
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', loadCart);

// Update cart UI function (needed for cart management)
function updateCartUI() {
    // This function is called from data.js but defined in script.js
    // It will be handled by the main script.js file
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
}

// Update trigger for development


