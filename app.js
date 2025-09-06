// Enhanced EcoFinds Application JavaScript

// Application State
let currentUser = null;
let users = [];
let products = [];
let cart = [];
let orders = [];
let transactions = [];
let giftCards = [];
let currentCategory = null;
let appliedGiftCard = null;
let selectedPaymentMethod = null;

// Enhanced Categories with data from JSON
const categories = [
    {
        id: 1,
        name: "Electronics",
        icon: "📱",
        color: "#3498db",
        subcategories: ["Smartphones", "Laptops", "Tablets", "Cameras", "Headphones"]
    },
    {
        id: 2,
        name: "Clothing",
        icon: "👗",
        color: "#e74c3c",
        subcategories: ["Men's Wear", "Women's Wear", "Kids Wear", "Shoes", "Accessories"]
    },
    {
        id: 3,
        name: "Home Appliances",
        icon: "🏠",
        color: "#f39c12",
        subcategories: ["Kitchen", "Laundry", "Cleaning", "Air Treatment", "Small Appliances"]
    },
    {
        id: 4,
        name: "Groceries",
        icon: "🥬",
        color: "#27ae60",
        subcategories: ["Fresh Produce", "Dairy", "Packaged Foods", "Beverages", "Snacks"]
    },
    {
        id: 5,
        name: "Beauty Products",
        icon: "💄",
        color: "#e67e22",
        subcategories: ["Skincare", "Makeup", "Haircare", "Fragrances", "Personal Care"]
    },
    {
        id: 6,
        name: "Toys",
        icon: "🧸",
        color: "#9b59b6",
        subcategories: ["Educational", "Action Figures", "Board Games", "Outdoor Toys", "Arts & Crafts"]
    },
    {
        id: 7,
        name: "Sports",
        icon: "⚽",
        color: "#34495e",
        subcategories: ["Fitness Equipment", "Sports Clothing", "Outdoor Gear", "Team Sports", "Individual Sports"]
    }
];

// Enhanced Products with detailed information
const sampleProducts = [
    {
        id: 1,
        title: "iPhone 13 Pro - Excellent Condition",
        description: "Barely used iPhone 13 Pro with 256GB storage. Includes original charger, box, and premium case. No scratches or damage.",
        category: "Electronics",
        subcategory: "Smartphones",
        price: 650,
        originalPrice: 999,
        savings: 349,
        seller: "TechDeals Pro",
        rating: 4.8,
        reviews: 24,
        stock: 3,
        condition: "Like New",
        specs: ["256GB Storage", "5G Ready", "Face ID", "Triple Camera System"],
        images: ["📱", "📷", "🔋", "📦"]
    },
    {
        id: 2,
        title: "Vintage Denim Jacket - Premium Quality",
        description: "Classic vintage denim jacket from the 90s. Authentic distressed look with perfect fit. Sustainable fashion at its best.",
        category: "Clothing",
        subcategory: "Men's Wear",
        price: 45,
        originalPrice: 120,
        savings: 75,
        seller: "Vintage Finds",
        rating: 4.9,
        reviews: 31,
        stock: 1,
        condition: "Very Good",
        specs: ["Size L", "100% Cotton", "Authentic Vintage", "Machine Washable"],
        images: ["👕", "🏷️", "📏", "🧵"]
    },
    {
        id: 3,
        title: "Samsung Smart Refrigerator - 2022 Model",
        description: "Energy-efficient smart refrigerator with touch display and WiFi connectivity. Perfect condition, used for only 6 months.",
        category: "Home Appliances",
        subcategory: "Kitchen",
        price: 800,
        originalPrice: 1299,
        savings: 499,
        seller: "ApplianceHub",
        rating: 4.7,
        reviews: 18,
        stock: 2,
        condition: "Excellent",
        specs: ["Smart Features", "Energy Star", "Touch Display", "WiFi Enabled"],
        images: ["❄️", "📱", "⚡", "🌟"]
    },
    {
        id: 4,
        title: "Organic Fresh Produce Bundle",
        description: "Weekly organic vegetable and fruit bundle. Locally sourced, pesticide-free produce delivered fresh to your door.",
        category: "Groceries",
        subcategory: "Fresh Produce",
        price: 25,
        originalPrice: 35,
        savings: 10,
        seller: "Green Farms Co-op",
        rating: 4.9,
        reviews: 156,
        stock: 50,
        condition: "Fresh",
        specs: ["Organic Certified", "Locally Sourced", "Pesticide Free", "Weekly Delivery"],
        images: ["🥕", "🥬", "🍎", "🌱"]
    },
    {
        id: 5,
        title: "Premium Skincare Set - Unopened",
        description: "Complete skincare routine set from premium brand. All products unopened and within expiry. Perfect for self-care.",
        category: "Beauty Products",
        subcategory: "Skincare",
        price: 85,
        originalPrice: 150,
        savings: 65,
        seller: "Beauty Bargains",
        rating: 4.6,
        reviews: 42,
        stock: 8,
        condition: "New",
        specs: ["5-Step Routine", "All Skin Types", "Unopened", "Premium Brand"],
        images: ["🧴", "✨", "🌸", "💆"]
    },
    {
        id: 6,
        title: "Educational STEM Building Set",
        description: "Award-winning STEM building set for kids 8+. Develops engineering skills while having fun. All pieces included.",
        category: "Toys",
        subcategory: "Educational",
        price: 35,
        originalPrice: 60,
        savings: 25,
        seller: "Learning Toys Plus",
        rating: 4.8,
        reviews: 73,
        stock: 12,
        condition: "Like New",
        specs: ["Ages 8+", "300+ Pieces", "STEM Learning", "Award Winner"],
        images: ["🔧", "🏗️", "🧠", "🏆"]
    },
    {
        id: 7,
        title: "Professional Tennis Racket",
        description: "High-performance tennis racket used by semi-professionals. Excellent grip and power. Comes with protective cover.",
        category: "Sports",
        subcategory: "Individual Sports",
        price: 120,
        originalPrice: 200,
        savings: 80,
        seller: "Sports Elite",
        rating: 4.7,
        reviews: 29,
        stock: 4,
        condition: "Very Good",
        specs: ["Professional Grade", "Lightweight", "Power & Control", "Protective Cover"],
        images: ["🎾", "🏆", "💪", "🎯"]
    },
    {
        id: 8,
        title: "MacBook Air M1 - 2021",
        description: "Apple MacBook Air with M1 chip. Perfect for students and professionals. Excellent battery life and performance.",
        category: "Electronics",
        subcategory: "Laptops",
        price: 750,
        originalPrice: 999,
        savings: 249,
        seller: "Mac Experts",
        rating: 4.9,
        reviews: 67,
        stock: 2,
        condition: "Excellent",
        specs: ["M1 Chip", "8GB RAM", "256GB SSD", "13-inch Display"],
        images: ["💻", "⚡", "🔋", "🍎"]
    },
    {
        id: 9,
        title: "Designer Handbag - Authentic",
        description: "Authentic designer handbag in excellent condition. Comes with authenticity certificate and dust bag.",
        category: "Clothing",
        subcategory: "Accessories",
        price: 180,
        originalPrice: 350,
        savings: 170,
        seller: "Luxury Resale",
        rating: 4.8,
        reviews: 38,
        stock: 1,
        condition: "Excellent",
        specs: ["Authentic", "Leather", "Certificate Included", "Dust Bag"],
        images: ["👜", "🏷️", "✅", "👑"]
    },
    {
        id: 10,
        title: "Espresso Machine - Barista Quality",
        description: "Professional-grade espresso machine for home use. Makes café-quality coffee. Recently serviced and calibrated.",
        category: "Home Appliances",
        subcategory: "Small Appliances",
        price: 220,
        originalPrice: 400,
        savings: 180,
        seller: "Coffee Connoisseur",
        rating: 4.6,
        reviews: 51,
        stock: 3,
        condition: "Very Good",
        specs: ["Barista Quality", "Recently Serviced", "Multiple Settings", "Steam Wand"],
        images: ["☕", "⚙️", "🎛️", "🥛"]
    }
];

// Payment Methods
const paymentMethods = [
    {
        id: 1,
        name: "EcoFinds Wallet",
        icon: "💰",
        description: "Pay using Wallet Balance",
        type: "wallet"
    },
    {
        id: 2,
        name: "UPI Payment",
        icon: "📱",
        description: "Pay using UPI QR Code",
        type: "upi"
    },
    {
        id: 3,
        name: "Debit Card",
        icon: "💳",
        description: "Pay using Debit Card",
        type: "card"
    },
    {
        id: 4,
        name: "Net Banking",
        icon: "🏦",
        description: "Pay using Net Banking",
        type: "netbanking"
    }
];

// Banks
const banks = [
    { id: 1, name: "State Bank of India", code: "SBI", logo: "🏦", color: "#1e3a8a" },
    { id: 2, name: "HDFC Bank", code: "HDFC", logo: "🏛️", color: "#dc2626" },
    { id: 3, name: "ICICI Bank", code: "ICICI", logo: "🏪", color: "#f97316" },
    { id: 4, name: "Axis Bank", code: "AXIS", logo: "🏢", color: "#7c3aed" },
    { id: 5, name: "Kotak Mahindra", code: "KOTAK", logo: "🏭", color: "#dc2626" },
    { id: 6, name: "Punjab National Bank", code: "PNB", logo: "🏦", color: "#059669" }
];

// Order Statuses
const orderStatuses = [
    { id: 1, status: "ordered", label: "Order Placed", icon: "📋", color: "#3498db" },
    { id: 2, status: "processing", label: "Processing", icon: "⚙️", color: "#f39c12" },
    { id: 3, status: "shipped", label: "Shipped", icon: "📦", color: "#e67e22" },
    { id: 4, status: "out_for_delivery", label: "Out for Delivery", icon: "🚛", color: "#e74c3c" },
    { id: 5, status: "delivered", label: "Delivered", icon: "✅", color: "#27ae60" }
];

// Sample User with wallet
const sampleUser = {
    id: 1,
    email: "john@example.com",
    password: "password123",
    username: "EcoJohn",
    joinDate: "2025-01-15",
    walletBalance: 150.00
};

// Initialize application
function init() {
    users = [sampleUser];
    products = [...sampleProducts];
    cart = [];
    orders = [];
    transactions = [];
    giftCards = [];
    
    setupEventListeners();
    showView('auth');
}

// Setup event listeners
function setupEventListeners() {
    // Authentication forms
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
    
    // Add money form
    document.getElementById('add-money-form').addEventListener('submit', handleAddMoney);
    
    // Search
    document.getElementById('search-input').addEventListener('input', handleSearch);
    
    // Navigation
    document.querySelectorAll('.nav-btn, .bottom-nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.target.closest('button').dataset.view;
            if (view) showView(view);
        });
    });
}

// Authentication
function switchAuthTab(tab) {
    const loginTab = document.querySelector('.auth-tab:first-child');
    const signupTab = document.querySelector('.auth-tab:last-child');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        if (!currentUser.walletBalance) currentUser.walletBalance = 0;
        showMessage('Login successful!', 'success');
        showView('dashboard');
        updateHeader();
        updateDashboard();
    } else {
        showMessage('Invalid email or password', 'error');
    }
}

function handleSignup(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    if (users.find(u => u.email === email)) {
        showMessage('User with this email already exists', 'error');
        return;
    }
    
    const newUser = {
        id: users.length + 1,
        username,
        email,
        password,
        joinDate: new Date().toISOString().split('T')[0],
        walletBalance: 0
    };
    
    users.push(newUser);
    currentUser = newUser;
    
    showMessage('Account created successfully!', 'success');
    showView('dashboard');
    updateHeader();
    updateDashboard();
}

// View management
function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show target view
    const targetView = document.getElementById(viewName + '-view') || document.getElementById('auth-view');
    targetView.classList.add('active');
    
    // Update header and navigation
    if (viewName === 'auth') {
        document.getElementById('header').classList.add('hidden');
        document.getElementById('bottom-nav').classList.add('hidden');
    } else {
        document.getElementById('header').classList.remove('hidden');
        document.getElementById('bottom-nav').classList.remove('hidden');
        updateBottomNav(viewName);
    }
    
    // Load view-specific data
    switch(viewName) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'categories':
            loadCategories();
            break;
        case 'products':
            loadProducts();
            break;
        case 'cart':
            loadCart();
            break;
        case 'checkout':
            loadCheckout();
            break;
        case 'wallet':
            loadWallet();
            break;
        case 'orders':
            loadOrders();
            break;
    }
}

function updateBottomNav(activeView) {
    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === activeView) {
            btn.classList.add('active');
        }
    });
}

function goBack() {
    if (currentCategory) {
        showView('categories');
    } else {
        showView('dashboard');
    }
}

// Header updates
function updateHeader() {
    updateCartCount();
    updateWalletDisplay();
}

function updateCartCount() {
    const count = cart.length;
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-items-dashboard').textContent = count;
}

function updateWalletDisplay() {
    const balance = currentUser.walletBalance.toFixed(2);
    document.getElementById('header-wallet-balance').textContent = balance;
    document.getElementById('dashboard-wallet-balance').textContent = balance;
    document.getElementById('wallet-balance').textContent = balance;
}

// Dashboard
function updateDashboard() {
    if (!currentUser) return;
    
    document.getElementById('dashboard-username').textContent = currentUser.username;
    
    const activeOrders = orders.filter(o => o.userId === currentUser.id && o.status !== 'delivered').length;
    const userGiftCards = giftCards.filter(g => g.userId === currentUser.id && g.balance > 0).length;
    
    document.getElementById('active-orders-count').textContent = activeOrders;
    document.getElementById('gift-cards-count').textContent = userGiftCards;
    
    updateWalletDisplay();
    updateCartCount();
    
    // Load featured categories
    const container = document.getElementById('dashboard-categories');
    container.innerHTML = categories.slice(0, 4).map(category => `
        <div class="category-card" onclick="showCategoryProducts('${category.name}')">
            <span class="category-icon">${category.icon}</span>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${products.filter(p => p.category === category.name).length} items</div>
        </div>
    `).join('');
}

// Categories
function loadCategories() {
    const container = document.getElementById('category-list');
    container.innerHTML = categories.map(category => `
        <div class="category-card" onclick="showCategoryProducts('${category.name}')">
            <span class="category-icon">${category.icon}</span>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${products.filter(p => p.category === category.name).length} items</div>
        </div>
    `).join('');
}

function showCategoryProducts(categoryName) {
    currentCategory = categoryName;
    document.getElementById('products-title').textContent = categoryName;
    showView('products');
}

// Products
function loadProducts() {
    const grid = document.getElementById('products-grid');
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    let filteredProducts = products;
    
    if (currentCategory) {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm) || 
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your search.</p></div>';
        return;
    }
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-image">
                ${product.images[0]}
                <div class="product-rating">⭐ ${product.rating}</div>
            </div>
            <div class="product-info">
                <div class="product-condition">${product.condition}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-meta">
                    <div class="product-price">
                        <div class="current-price">$${product.price}</div>
                        <div class="original-price">$${product.originalPrice}</div>
                        <div class="savings">Save $${product.savings}</div>
                    </div>
                    <span class="product-category">${product.category}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn--primary btn--sm" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const content = document.getElementById('product-detail-content');
    content.innerHTML = `
        <div class="product-detail-image">
            ${product.images[0]}
            <div class="product-detail-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
        </div>
        <div class="product-detail-info">
            <h1>${product.title}</h1>
            <div class="product-detail-prices">
                <span class="product-detail-current-price">$${product.price}</span>
                <span class="product-detail-original-price">$${product.originalPrice}</span>
                <span class="product-detail-savings">Save $${product.savings}!</span>
            </div>
            <div class="product-condition">${product.condition}</div>
            <div class="product-specs">
                <h4>Specifications:</h4>
                <div class="specs-list">
                    ${product.specs.map(spec => `<span class="spec-item">${spec}</span>`).join('')}
                </div>
            </div>
            <div class="product-detail-description">
                <p>${product.description}</p>
                <p><strong>Seller:</strong> ${product.seller}</p>
                <p><strong>Stock:</strong> ${product.stock} available</p>
            </div>
            <div class="product-detail-actions">
                <button class="btn btn--primary btn--lg" onclick="addToCart(${product.id})">Add to Cart - $${product.price}</button>
                <button class="btn btn--outline btn--lg" onclick="goBack()">Back to Browse</button>
            </div>
        </div>
    `;
    
    showView('product-detail');
}

function handleSearch() {
    loadProducts();
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (cart.find(c => c.id === productId)) {
        showMessage('Product already in cart!', 'error');
        return;
    }
    
    cart.push(product);
    updateCartCount();
    showMessage('Added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(c => c.id !== productId);
    updateCartCount();
    loadCart();
    showMessage('Removed from cart!', 'success');
}

function loadCart() {
    const content = document.getElementById('cart-content');
    const footer = document.getElementById('cart-footer');
    
    if (cart.length === 0) {
        content.innerHTML = '<div class="cart-empty"><h3>Your cart is empty</h3><p>Add some products to get started!</p></div>';
        footer.innerHTML = '';
        return;
    }
    
    content.innerHTML = cart.map(product => `
        <div class="cart-item">
            <div class="cart-item-image">${product.images[0]}</div>
            <div class="cart-item-info">
                <div class="cart-item-title">${product.title}</div>
                <div class="cart-item-price">$${product.price}</div>
            </div>
            <button class="btn btn--outline btn--sm" onclick="removeFromCart(${product.id})">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, product) => sum + product.price, 0);
    
    footer.innerHTML = `
        <div class="cart-total">
            <span>Total: $${total.toFixed(2)}</span>
        </div>
        <button class="btn btn--primary btn--full-width btn--lg" onclick="showView('checkout')">Proceed to Checkout</button>
    `;
}

// Checkout
function loadCheckout() {
    if (cart.length === 0) {
        showView('cart');
        return;
    }
    
    // Order summary
    const orderSummary = document.getElementById('order-summary');
    orderSummary.innerHTML = cart.map(product => `
        <div class="order-item">
            <span>${product.title}</span>
            <span>$${product.price}</span>
        </div>
    `).join('');
    
    // Payment methods
    const paymentContainer = document.getElementById('payment-methods');
    paymentContainer.innerHTML = paymentMethods.map(method => `
        <div class="payment-method ${method.type === 'wallet' && currentUser.walletBalance < getCartTotal() ? 'disabled' : ''}" 
             onclick="selectPaymentMethod('${method.type}')">
            <span class="payment-icon">${method.icon}</span>
            <div class="payment-name">${method.name}</div>
            <div class="payment-description">
                ${method.description}
                ${method.type === 'wallet' ? `(Balance: $${currentUser.walletBalance.toFixed(2)})` : ''}
            </div>
        </div>
    `).join('');
    
    updateCheckoutTotals();
}

function selectPaymentMethod(type) {
    // Check wallet balance
    if (type === 'wallet' && currentUser.walletBalance < getCartTotal()) {
        showMessage('Insufficient wallet balance!', 'error');
        return;
    }
    
    selectedPaymentMethod = type;
    
    // Update visual selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });
    event.target.closest('.payment-method').classList.add('selected');
}

function applyGiftCard() {
    const code = document.getElementById('gift-card-input').value.trim();
    if (!code) return;
    
    const giftCard = giftCards.find(g => g.code === code && g.balance > 0 && g.userId === currentUser.id);
    
    if (!giftCard) {
        showMessage('Invalid or expired gift card!', 'error');
        return;
    }
    
    appliedGiftCard = giftCard;
    document.getElementById('gift-card-applied').classList.remove('hidden');
    document.getElementById('gift-card-discount').textContent = Math.min(giftCard.balance, getCartTotal()).toFixed(2);
    updateCheckoutTotals();
    showMessage('Gift card applied!', 'success');
}

function updateCheckoutTotals() {
    const subtotal = getCartTotal();
    const giftCardDiscount = appliedGiftCard ? Math.min(appliedGiftCard.balance, subtotal) : 0;
    const total = subtotal - giftCardDiscount;
    
    document.getElementById('checkout-subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('checkout-gift-discount').textContent = giftCardDiscount.toFixed(2);
    document.getElementById('checkout-total').textContent = total.toFixed(2);
    
    if (giftCardDiscount > 0) {
        document.getElementById('gift-card-discount-line').style.display = 'flex';
    }
}

function getCartTotal() {
    return cart.reduce((sum, product) => sum + product.price, 0);
}

function processPayment() {
    if (!selectedPaymentMethod) {
        showMessage('Please select a payment method!', 'error');
        return;
    }
    
    const total = getCartTotal() - (appliedGiftCard ? Math.min(appliedGiftCard.balance, getCartTotal()) : 0);
    
    if (selectedPaymentMethod === 'wallet' && currentUser.walletBalance < total) {
        showMessage('Insufficient wallet balance!', 'error');
        return;
    }
    
    showPaymentInterface(selectedPaymentMethod, total);
}

function showPaymentInterface(method, amount) {
    const container = document.getElementById('payment-container');
    
    switch(method) {
        case 'wallet':
            container.innerHTML = `
                <div class="payment-method-card">
                    <h3>💰 Wallet Payment</h3>
                    <p>Amount to be deducted: $${amount.toFixed(2)}</p>
                    <p>Remaining balance: $${(currentUser.walletBalance - amount).toFixed(2)}</p>
                    <button class="btn btn--primary btn--lg" onclick="completePayment('wallet', ${amount})">Confirm Payment</button>
                    <button class="btn btn--outline btn--lg" onclick="showView('checkout')">Cancel</button>
                </div>
            `;
            break;
        case 'upi':
            container.innerHTML = `
                <div class="payment-method-card">
                    <h3>📱 UPI Payment</h3>
                    <div class="qr-code">📱 QR</div>
                    <p>Scan QR code with your UPI app</p>
                    <p>Amount: $${amount.toFixed(2)}</p>
                    <button class="btn btn--primary btn--lg" onclick="simulatePayment(${amount})">Simulate Payment</button>
                    <button class="btn btn--outline btn--lg" onclick="showView('checkout')">Cancel</button>
                </div>
            `;
            break;
        case 'card':
            container.innerHTML = `
                <div class="payment-method-card">
                    <h3>💳 Debit Card Payment</h3>
                    <form onsubmit="simulatePayment(${amount}); return false;">
                        <div class="form-group">
                            <label class="form-label">Card Number</label>
                            <input type="text" class="form-control" placeholder="1234 5678 9012 3456" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Expiry Date</label>
                            <input type="text" class="form-control" placeholder="MM/YY" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">CVV</label>
                            <input type="password" class="form-control" placeholder="123" required>
                        </div>
                        <button type="submit" class="btn btn--primary btn--lg">Pay $${amount.toFixed(2)}</button>
                        <button type="button" class="btn btn--outline btn--lg" onclick="showView('checkout')">Cancel</button>
                    </form>
                </div>
            `;
            break;
        case 'netbanking':
            container.innerHTML = `
                <div class="payment-method-card">
                    <h3>🏦 Net Banking</h3>
                    <p>Select your bank:</p>
                    <div class="bank-selection">
                        ${banks.map(bank => `
                            <div class="bank-option" onclick="selectBank('${bank.code}')">
                                <div class="bank-logo">${bank.logo}</div>
                                <div class="bank-name">${bank.code}</div>
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn btn--primary btn--lg" onclick="simulatePayment(${amount})" id="netbanking-pay-btn" disabled>
                        Pay $${amount.toFixed(2)}
                    </button>
                    <button class="btn btn--outline btn--lg" onclick="showView('checkout')">Cancel</button>
                </div>
            `;
            break;
    }
    
    showView('payment');
}

function selectBank(bankCode) {
    document.querySelectorAll('.bank-option').forEach(option => {
        option.classList.remove('selected');
    });
    event.target.closest('.bank-option').classList.add('selected');
    document.getElementById('netbanking-pay-btn').disabled = false;
}

function simulatePayment(amount) {
    showLoading('Processing payment...');
    
    setTimeout(() => {
        completePayment('simulation', amount);
    }, 2000);
}

function completePayment(method, amount) {
    // Process payment
    if (method === 'wallet') {
        currentUser.walletBalance -= amount;
        addTransaction('debit', amount, 'Purchase payment');
    }
    
    // Use gift card if applied
    if (appliedGiftCard) {
        const discountUsed = Math.min(appliedGiftCard.balance, getCartTotal());
        appliedGiftCard.balance -= discountUsed;
    }
    
    // Create order
    const order = {
        id: generateOrderId(),
        userId: currentUser.id,
        items: [...cart],
        total: amount,
        status: 'ordered',
        paymentMethod: method,
        createdDate: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    orders.push(order);
    
    // Generate gift card if order > $50
    if (getCartTotal() > 50) {
        const giftCard = {
            id: generateGiftCardCode(),
            code: generateGiftCardCode(),
            balance: 10,
            userId: currentUser.id,
            createdDate: new Date().toISOString(),
            expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
        };
        giftCards.push(giftCard);
    }
    
    // Clear cart and reset
    cart = [];
    appliedGiftCard = null;
    selectedPaymentMethod = null;
    
    // Update UI
    updateHeader();
    hideLoading();
    
    showSuccess('Order placed successfully!', 'Your order #' + order.id + ' has been placed successfully. ' + 
                 (getCartTotal() > 50 ? 'You\'ve earned a $10 gift card!' : ''));
    
    // Simulate order progression
    simulateOrderProgress(order.id);
}

function simulateOrderProgress(orderId) {
    const statuses = ['processing', 'shipped', 'out_for_delivery', 'delivered'];
    let currentStatusIndex = 0;
    
    const interval = setInterval(() => {
        if (currentStatusIndex < statuses.length) {
            const order = orders.find(o => o.id === orderId);
            if (order) {
                order.status = statuses[currentStatusIndex];
                currentStatusIndex++;
            }
        } else {
            clearInterval(interval);
        }
    }, 10000); // Update every 10 seconds for demo
}

// Wallet Management
function loadWallet() {
    updateWalletDisplay();
    showTransactionHistory();
}

function showAddMoney() {
    document.getElementById('add-money-modal').classList.remove('hidden');
}

function setAmount(amount) {
    document.getElementById('add-money-amount').value = amount;
}

function handleAddMoney(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('add-money-amount').value);
    
    if (amount < 10 || amount > 1000) {
        showMessage('Amount must be between $10 and $1000', 'error');
        return;
    }
    
    showLoading('Adding money to wallet...');
    
    setTimeout(() => {
        currentUser.walletBalance += amount;
        addTransaction('credit', amount, 'Money added to wallet');
        updateWalletDisplay();
        closeModal('add-money-modal');
        document.getElementById('add-money-form').reset();
        hideLoading();
        showSuccess('Money Added!', `$${amount.toFixed(2)} has been added to your wallet.`);
    }, 1500);
}

function addTransaction(type, amount, description) {
    const transaction = {
        id: transactions.length + 1,
        userId: currentUser.id,
        type: type, // 'credit' or 'debit'
        amount: amount,
        description: description,
        date: new Date().toISOString(),
        transactionId: 'TXN' + Date.now()
    };
    
    transactions.push(transaction);
}

function showTransactionHistory() {
    const userTransactions = transactions.filter(t => t.userId === currentUser.id).sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (userTransactions.length === 0) {
        document.getElementById('wallet-content').innerHTML = `
            <div class="empty-state">
                <h3>No transactions yet</h3>
                <p>Your transaction history will appear here.</p>
            </div>
        `;
        return;
    }
    
    document.getElementById('wallet-content').innerHTML = `
        <div class="transaction-list">
            ${userTransactions.map(transaction => `
                <div class="transaction-item">
                    <div class="transaction-info">
                        <div class="transaction-icon ${transaction.type}">
                            ${transaction.type === 'credit' ? '💰' : '💸'}
                        </div>
                        <div class="transaction-details">
                            <h4>${transaction.description}</h4>
                            <p class="transaction-date">${formatDate(transaction.date)} • ${transaction.transactionId}</p>
                        </div>
                    </div>
                    <div class="transaction-amount ${transaction.type}">
                        ${transaction.type === 'credit' ? '+' : '-'}$${transaction.amount.toFixed(2)}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function showGiftCards() {
    const userGiftCards = giftCards.filter(g => g.userId === currentUser.id && g.balance > 0);
    
    if (userGiftCards.length === 0) {
        document.getElementById('wallet-content').innerHTML = `
            <div class="empty-state">
                <h3>No gift cards</h3>
                <p>Gift cards are earned on purchases over $50.</p>
            </div>
        `;
        return;
    }
    
    document.getElementById('wallet-content').innerHTML = `
        <div class="gift-cards-grid">
            ${userGiftCards.map(card => `
                <div class="gift-card">
                    <div class="gift-card-code">${card.code}</div>
                    <div class="gift-card-balance">$${card.balance.toFixed(2)}</div>
                    <div class="gift-card-expiry">Expires: ${formatDate(card.expiryDate)}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// Orders Management
function loadOrders() {
    const userOrders = orders.filter(o => o.userId === currentUser.id).sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
    
    if (userOrders.length === 0) {
        document.getElementById('orders-list').innerHTML = `
            <div class="empty-state">
                <h3>No orders yet</h3>
                <p>Your orders will appear here once you make a purchase.</p>
            </div>
        `;
        return;
    }
    
    document.getElementById('orders-list').innerHTML = userOrders.map(order => {
        const status = orderStatuses.find(s => s.status === order.status);
        return `
            <div class="order-card" onclick="showOrderDetail('${order.id}')">
                <div class="order-header">
                    <div class="order-number">Order #${order.id}</div>
                    <div class="order-date">${formatDate(order.createdDate)}</div>
                </div>
                <div class="order-status" style="background: ${status.color}20; color: ${status.color};">
                    ${status.icon} ${status.label}
                </div>
                <div class="order-items">
                    <div class="order-item-preview">${order.items.length} item(s)</div>
                </div>
                <div class="order-total">$${order.total.toFixed(2)}</div>
            </div>
        `;
    }).join('');
}

function showOrderDetail(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const currentStatusIndex = orderStatuses.findIndex(s => s.status === order.status);
    
    document.getElementById('order-detail-content').innerHTML = `
        <div class="order-detail">
            <div class="order-timeline">
                <h3>Order Progress</h3>
                ${orderStatuses.map((status, index) => `
                    <div class="timeline-item ${index <= currentStatusIndex ? 'completed' : ''} ${index === currentStatusIndex ? 'active' : ''}">
                        <div class="timeline-icon">${status.icon}</div>
                        <div class="timeline-content">
                            <h4>${status.label}</h4>
                            <p class="timeline-date">${index <= currentStatusIndex ? formatDate(order.createdDate) : 'Pending'}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="checkout-section">
                <h3>Order Details</h3>
                <div class="order-info">
                    <p><strong>Order ID:</strong> ${order.id}</p>
                    <p><strong>Order Date:</strong> ${formatDate(order.createdDate)}</p>
                    <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
                    <p><strong>Estimated Delivery:</strong> ${formatDate(order.estimatedDelivery)}</p>
                </div>
            </div>
            
            <div class="checkout-section">
                <h3>Items</h3>
                <div class="order-summary">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${item.title}</span>
                            <span>$${item.price}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-total">
                    <span>Total: $${order.total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `;
    
    showView('order-detail');
}

// Utility functions
function generateOrderId() {
    return 'ECO' + Date.now().toString().slice(-8);
}

function generateGiftCardCode() {
    return 'GC' + Math.random().toString(36).substr(2, 8).toUpperCase();
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Modal functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function showLoading(text) {
    document.getElementById('loading-text').textContent = text;
    document.getElementById('loading-modal').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading-modal').classList.add('hidden');
}

function showSuccess(title, message) {
    document.getElementById('success-title').textContent = title;
    document.getElementById('success-message').textContent = message;
    document.getElementById('success-modal').classList.remove('hidden');
}

// Message system
function showMessage(message, type) {
    // Remove existing messages
    document.querySelectorAll('.message').forEach(msg => msg.remove());
    
    const messageEl = document.createElement('div');
    messageEl.className = `message message--${type}`;
    messageEl.textContent = message;
    
    // Find current active view and prepend message
    const activeView = document.querySelector('.view.active');
    if (activeView) {
        const container = activeView.querySelector('.container') || activeView;
        container.insertBefore(messageEl, container.firstChild);
    }
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);