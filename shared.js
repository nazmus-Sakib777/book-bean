/**
 * Book & Bean Shared JavaScript
 * Contains functions used across multiple pages (navigation, cart, wishlist, etc.)
 * Developed by TEAM_HUNGRY_D-73
 */

/**
 * Loads the navigation bar into the <nav> element.
 * Dynamically changes links based on login status.
 */
function loadNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let navLinks = `
        <a href="index.html">Home</a>
        <a href="products.html">All Products</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
    `;

    if (loggedInUser) {
        // Add admin links if the user is an admin
        if (loggedInUser.email.includes('admin')) {
            navLinks += `<a href="admin_dashboard.html">Admin</a>`;
        }
        navLinks += `
            <a href="account.html">My Account</a>
            <a href="#" onclick="logout()">Logout</a>
        `;
    } else {
        navLinks += `
            <a href="login.html">Login</a>
            <a href="register.html">Register</a>
        `;
    }

    navbar.innerHTML = `
        <div class="nav-links">${navLinks}</div>
        <div class="nav-cart">
            <a href="cart.html">Cart (${cartCount})</a>
        </div>
    `;
}

/**
 * Logs the user out by clearing session storage and redirecting.
 */
function logout() {
    sessionStorage.removeItem('loggedInUser');
    alert('You have been logged out.');
    window.location.href = 'index.html';
}

/**
 * Initializes the product data in localStorage if it doesn't exist.
 */
function initializeProducts() {
    if (!localStorage.getItem('products')) {
        // The `initialProducts` array comes from data.js
        localStorage.setItem('products', JSON.stringify(initialProducts));
    }
}

/**
 * Adds a product to the cart in sessionStorage.
 */
function addToCart(productId) {
    const allProducts = JSON.parse(localStorage.getItem('products')) || [];
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    let itemInCart = cart.find(item => item.id === productId);

    if (itemInCart) {
        itemInCart.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    sessionStorage.setItem('cart', JSON.stringify(cart));
    alert(`'${product.name}' has been added to your cart.`);
    loadNavbar(); // Update cart count immediately
}


/**
 * NEW FUNCTION: Adds a product to the wishlist in localStorage.
 */
function addToWishlist(productId) {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        alert('Please log in to add items to your wishlist.');
        window.location.href = 'login.html';
        return;
    }

    const allProducts = JSON.parse(localStorage.getItem('products')) || [];
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || {};
    let userWishlist = wishlist[loggedInUser.email] || [];
    
    if (userWishlist.find(item => item.id === productId)) {
        alert(`'${product.name}' is already in your wishlist.`);
    } else {
        userWishlist.push(product);
        wishlist[loggedInUser.email] = userWishlist;
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert(`'${product.name}' has been added to your wishlist.`);
    }
}


// Universal initialization for all pages
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
    loadNavbar();
});