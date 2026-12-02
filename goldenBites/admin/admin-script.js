document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser !== 'admin@gmail.com') {
        window.location.href = '../login.html';
        return;
    }
    
    // Initial Load
    updateDashboardStats();
    loadProductsView();
    setupNavigation();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.admin-nav a');
    const sections = document.querySelectorAll('.admin-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            
            // Toggle Active Classes
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');

            if (targetId === 'dashboard-view') updateDashboardStats();
            if (targetId === 'products-view') loadProductsView();
            if (targetId === 'orders-view') loadOrdersView();
        });
    });
}

// ---------------- DASHBOARD ---------------- //
function updateDashboardStats() {
    const stats = getSummaryStats();
    document.getElementById('total-revenue').innerText = `Rs ${stats.revenue}`;
    document.getElementById('total-orders').innerText = stats.orders;
    document.getElementById('pending-orders').innerText = stats.pending;
}

// ---------------- PRODUCTS ---------------- //
function loadProductsView() {
    const products = getAdminProducts();
    const tbody = document.getElementById('products-body');
    tbody.innerHTML = '';

    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${p.image}" alt="${p.name}" width="50" style="border-radius:4px;"></td>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>Rs ${p.price}</td>
            <td>${p.stock}</td>
            <td>
                <button class="btn-small edit-btn" onclick="editProduct(${p.id})">Edit</button>
                <button class="btn-small delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function showAddProductModal() {
    document.getElementById('product-modal-title').innerText = 'Add New Product';
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
    document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const price = document.getElementById('product-price').value;
    const category = document.getElementById('product-category').value;
    const image = document.getElementById('product-image').value;
    const stock = document.getElementById('product-stock').value;
    
    let products = getAdminProducts();
    
    if (id) {
        // Edit
        const index = products.findIndex(p => p.id == id);
        if (index > -1) {
            products[index] = { ...products[index], name, price, category, image, stock };
        }
    } else {
        // Add
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, price, category, image, stock, description: "" });
    }
    
    saveAdminProducts(products);
    
    // Also update main frontend data for demo purposes
    // Realistically backend handles sync
    
    
    closeProductModal();
    loadProductsView();
    alert('Product saved successfully');
}

function editProduct(id) {
    const products = getAdminProducts();
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('product-modal-title').innerText = 'Edit Product';
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-image').value = product.image;
        document.getElementById('product-stock').value = product.stock || 0;
        
        document.getElementById('product-modal').classList.add('active');
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = getAdminProducts();
        products = products.filter(p => p.id !== id);
        saveAdminProducts(products);
        loadProductsView();
    }
}

// ---------------- ORDERS ---------------- //
function loadOrdersView() {
    const orders = getAdminOrders();
    const tbody = document.getElementById('orders-body');
    tbody.innerHTML = '';

    orders.forEach(o => {
        const tr = document.createElement('tr');
        
        let itemsHtml = o.items.map(i => `${i.quantity}x ${i.name}`).join('<br>');
        
        tr.innerHTML = `
            <td>#${o.id}</td>
            <td>${o.date}</td>
            <td>${o.userName} (${o.userEmail})</td>
            <td>${itemsHtml}</td>
            <td>Rs ${o.total}</td>
            <td>${o.formattedPaymentMethod || 'Cash on Delivery'}</td>
            <td>
                <span class="status-badge ${o.status}">${o.status}</span>
            </td>
            <td>
                ${o.status === 'pending' ? `<button class="btn-small complete-btn" onclick="completeOrder(${o.id})">Mark Complete</button>` : '-'}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function completeOrder(id) {
    let orders = getAdminOrders();
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = 'completed';
        saveAdminOrders(orders);
        loadOrdersView();
        updateDashboardStats();
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../login.html';
}

