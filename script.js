// Menu items with real images and rupees pricing
const menuItems = [
    {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, and tomato sauce',
        price: 299,
        category: 'pizza',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop',
        rating: 4.5
    },
    {
        id: 2,
        name: 'Pepperoni Pizza',
        description: 'Classic pepperoni with extra cheese',
        price: 349,
        category: 'pizza',
        image: 'https://th.bing.com/th/id/OIP.gkCxO_hkWjHn1bU_osu1DAHaKX?w=142&h=199&c=7&r=0&o=7&pid=1.7&rm=3?w=400&h=300&fit=crop',
        rating: 4.8
    },
    {
        id: 3,
        name: 'Veggie Pizza',
        description: 'Loaded with fresh vegetables',
        price: 279,
        category: 'pizza',
        image: 'https://th.bing.com/th/id/OIP.XrsxLYRi8yaS-MQzt7yutAHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3?w=400&h=300&fit=crop',
        rating: 4.3
    },
    {
        id: 4,
        name: 'Classic Burger',
        description: 'Beef patty with lettuce, tomato, and special sauce',
        price: 199,
        category: 'burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        rating: 4.6
    },
    {
        id: 5,
        name: 'Cheese Burger',
        description: 'Double patty with melted cheese and onions',
        price: 249,
        category: 'burger',
        image: 'https://th.bing.com/th/id/OIP.7UwwQzPwjeOi3pvjbJiLiQHaD4?w=335&h=180&c=7&r=0&o=7&pid=1.7&rm=3?w=400&h=300&fit=crop',
        rating: 4.7
    },
    {
        id: 6,
        name: 'Spicy Chicken Burger',
        description: 'Crispy fried chicken with spicy mayo',
        price: 229,
        category: 'burger',
        image: 'https://th.bing.com/th/id/OIP.DSQ6D7P9tf6GLRqarG7xnQHaHa?w=187&h=187&c=7&r=0&o=7&pid=1.7&rm=3?w=400&h=300&fit=crop',
        rating: 4.4
    },
    {
        id: 7,
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables and soy sauce',
        price: 179,
        category: 'noodles',
        image: 'https://th.bing.com/th/id/OIP.fRtOwvMEiTug78VLIAd91wHaLH?w=184&h=276&c=7&r=0&o=7&pid=1.7&rm=3?w=400&h=300&fit=crop',
        rating: 4.5
    },
    {
        id: 8,
        name: 'Chow Mein',
        description: 'Crispy noodles with mixed vegetables',
        price: 189,
        category: 'noodles',
        image: 'https://www.onceuponachef.com/images/2023/06/Chicken-Chow-Mein-Hero-7-scaled.jpg?w=400&h=300&fit=crop',
        rating: 4.6
    },
    {
        id: 9,
        name: 'Garlic Butter Noodles',
        description: 'Soft noodles tossed in garlic and butter',
        price: 199,
        category: 'noodles',
        image: 'https://tse1.mm.bing.net/th/id/OIP.Xu9Z3ju6ri2dRMCz1DIS0AHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3?w=400&h=300&fit=crop',
        rating: 4.7
    },
    {
        id: 10,
        name: 'Chicken Biryani',
        description: 'Aromatic rice with tender chicken and spices',
        price: 349,
        category: 'biryani',
        image: 'https://www.cookwithnabeela.com/wp-content/uploads/2025/01/ChickenBiryani.webp?w=400&h=300&fit=crop',
        rating: 4.8
    },
    {
        id: 11,
        name: 'Mutton Biryani',
        description: 'Slow-cooked mutton with basmati rice',
        price: 399,
        category: 'biryani',
        image: 'https://www.cookwithnabeela.com/wp-content/uploads/2025/01/ChickenBiryani.webp?w=400&h=300&fit=crop',
        rating: 4.9
    },
    {
        id: 12,
        name: 'Veg Biryani',
        description: 'Fragrant rice with mixed vegetables',
        price: 249,
        category: 'biryani',
        image: 'https://www.cookwithkushi.com/wp-content/uploads/2015/04/best_vegetable_biryani_recipe.jpg?w=400&h=300&fit=crop',
        rating: 4.5
    },
    {
        id: 13,
        name: 'Chocolate Cake',
        description: 'Rich and moist chocolate sponge cake',
        price: 199,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
        rating: 4.7
    },
    {
        id: 14,
        name: 'Cheesecake',
        description: 'Creamy New York style cheesecake',
        price: 249,
        category: 'dessert',
        image: 'https://stateofdinner.com/wp-content/uploads/2023/03/philadelphia-cheesecake-featured.jpg?w=400&h=300&fit=crop',
        rating: 4.8
    },
    {
        id: 15,
        name: 'Gulab Jamun',
        description: 'Soft, spongy Indian sweets in sugar syrup',
        price: 149,
        category: 'dessert',
        image: 'https://as2.ftcdn.net/v2/jpg/08/94/76/25/1000_F_894762571_KXz2mTpbcjHRGMg48iiU4CnI9v7La4EN.jpg?w=400&h=300&fit=crop',
        rating: 4.6
    }
];

// Shopping cart array
let cart = [];

// Current filter category
let currentCategory = 'all';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    displayMenuItems(menuItems);
});

// Display menu items
function displayMenuItems(items) {
    const menuGrid = document.getElementById('menuGrid');
    const noResults = document.getElementById('noResults');
    
    menuGrid.innerHTML = '';
    
    if (items.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    items.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-image" onerror="this.src='https://via.placeholder.com/400x300?text=${item.name}'">
            <div class="menu-info">
                <div class="menu-name">${item.name}</div>
                <div class="menu-description">${item.description}</div>
                <div class="menu-rating">
                    ${'★'.repeat(Math.floor(item.rating))} (${item.rating})
                </div>
                <div class="menu-footer">
                    <div class="menu-price">₹${item.price}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuCard);
    });
}

// Add to cart function
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingCartItem = cart.find(c => c.id === itemId);
    
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCart();
}

// Update cart display
function updateCart() {
    updateCartCount();
    displayCartItems();
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        document.getElementById('totalPrice').textContent = '0';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price} x ${item.quantity} = ₹${itemTotal}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="decrementQuantity(${item.id})">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="incrementQuantity(${item.id})">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });
    
    document.getElementById('totalPrice').textContent = total;
}

// Increment quantity
function incrementQuantity(itemId) {
    const cartItem = cart.find(c => c.id === itemId);
    if (cartItem) {
        cartItem.quantity += 1;
        updateCart();
    }
}

// Decrement quantity
function decrementQuantity(itemId) {
    const cartItem = cart.find(c => c.id === itemId);
    if (cartItem && cartItem.quantity > 1) {
        cartItem.quantity -= 1;
        updateCart();
    } else if (cartItem && cartItem.quantity === 1) {
        removeFromCart(itemId);
    }
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    updateCart();
}

// Toggle cart modal
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.toggle('active');
}

// Close cart when clicking outside
document.addEventListener('click', function(event) {
    const cartModal = document.getElementById('cartModal');
    const cartIcon = document.querySelector('.cart-icon');
    
    if (!cartModal.contains(event.target) && !cartIcon.contains(event.target)) {
        cartModal.classList.remove('active');
    }
});

// Search functionality
function searchFood() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        currentCategory = 'all';
        displayMenuItems(menuItems);
        return;
    }
    
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
    
    displayMenuItems(filteredItems);
}

// Allow search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchFood();
        }
    });
});

// Filter by category
function filterByCategory(category) {
    currentCategory = category;
    
    if (category === 'all') {
        displayMenuItems(menuItems);
    } else {
        const filteredItems = menuItems.filter(item => item.category === category);
        displayMenuItems(filteredItems);
    }
    
    // Clear search input
    document.getElementById('searchInput').value = '';
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderSummary = cart.map(item => `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`).join('\n');
    
    alert(`Order Summary:\n\n${orderSummary}\n\nTotal: ₹${totalPrice}\n\nThank you for your order! Your food will be delivered soon.`);
    
    // Clear cart
    cart = [];
    updateCart();
    toggleCart();
}