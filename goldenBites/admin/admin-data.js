// Admin Data Source
const INITIAL_PRODUCTS = [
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

const INITIAL_ORDERS = [
    {
        id: 101,
        userEmail: "user@gmail.com",
        userName: "Guest User",
        date: "2026-03-17 10:30",
        items: [
            { name: "Classic Burger", price: 1200, quantity: 2 },
            { name: "Fresh Lemonade", price: 400, quantity: 2 }
        ],
        total: 3200,
        status: "pending"
    },
    {
        id: 102,
        userEmail: "jane@example.com",
        userName: "Jane Smith",
        date: "2026-03-16 19:15",
        items: [
            { name: "Cheese Pizza", price: 1800, quantity: 1 }
        ],
        total: 1800,
        status: "completed"
    }
];

// Initialize Data if not exists
if (!localStorage.getItem('adminProducts')) {
    localStorage.setItem('adminProducts', JSON.stringify(INITIAL_PRODUCTS));
}
if (!localStorage.getItem('adminOrders')) {
    localStorage.setItem('adminOrders', JSON.stringify(INITIAL_ORDERS));
}

function getAdminProducts() {
    return JSON.parse(localStorage.getItem('adminProducts')) || [];
}

function saveAdminProducts(products) {
    localStorage.setItem('adminProducts', JSON.stringify(products));
}

function getAdminOrders() {
    return JSON.parse(localStorage.getItem('adminOrders')) || [];
}

function saveAdminOrders(orders) {
    localStorage.setItem('adminOrders', JSON.stringify(orders));
}

// Stats
function getSummaryStats() {
    const orders = getAdminOrders();
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    
    return {
        revenue: totalRevenue,
        orders: totalOrders,
        pending: pendingOrders
    };
}
