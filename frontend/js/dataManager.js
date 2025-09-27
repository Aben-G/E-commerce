// --- Data Manager for LocalStorage ---

// Initialize data structures in localStorage if they don't exist
function initializeStore() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify([]));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }\n}

// --- Product Functions ---

/**
 * Retrieves all products from localStorage.
 * @returns {Array} An array of product objects.
 */
export function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

/**
 * Saves a new product or updates an existing one.
 * @param {object} product - The product object to save.
 * @returns {object} The saved product object.
 */
export function saveProduct(product) {
    const products = getProducts();
    if (product.id) {
        // Update existing product
        const index = products.findIndex(p => p.id === product.id);
        if (index !== -1) {
            products[index] = { ...products[index], ...product };
        }
    } else {
        // Add new product
        product.id = Date.now(); // Simple unique ID
        products.push(product);
    }
    localStorage.setItem('products', JSON.stringify(products));
    return product;
}

/**
 * Deletes a product by its ID.
 * @param {number} productId - The ID of the product to delete.
 */
export function deleteProduct(productId) {
    let products = getProducts();
    products = products.filter(p => p.id !== productId);
    localStorage.setItem('products', JSON.stringify(products));
}

/**
 * Retrieves a single product by its ID.
 * @param {number} productId - The ID of the product.
 * @returns {object|null} The product object or null if not found.
 */
export function getProductById(productId) {
    const products = getProducts();
    return products.find(p => p.id === productId) || null;
}

// --- Cart Functions ---

/**
 * Retrieves the cart from localStorage.
 * @returns {Array} An array of cart item objects.
 */
export function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

/**
 * Saves the entire cart to localStorage.
 * @param {Array} cart - The array of cart items.
 */
export function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

/**
 * Adds an item to the cart or updates its quantity.
 * @param {number} productId - The ID of the product to add.
 * @param {number} quantity - The quantity to add.
 */
export function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const product = getProductById(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart(cart);
}

/**
 * Removes an item from the cart.
 * @param {number} productId - The ID of the product to remove.
 */
export function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
}

/**
 * Updates the quantity of an item in the cart.
 * @param {number} productId - The ID of the product to update.
 * @param {number} quantity - The new quantity.
 */
export function updateCartQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
    }
    saveCart(cart);
}

/**
 * Clears the entire cart.
 */
export function clearCart() {
    saveCart([]);
}

// Initialize the store on script load
initializeStore();
