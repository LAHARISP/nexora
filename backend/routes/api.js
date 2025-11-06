// routes/api.js
const express = require('express');
const router = express.Router();

const Product = require('../models/Product');
const CartItem = require('../models/CartItem');

// --- Product Routes ---

// GET /api/products
router.get('/products', async (req, res) => {
    try {
        let products = await Product.find();
        
        // If DB is empty, add mock products
        if (products.length === 0) {
            const mockProducts = [
                { name: 'Vibe T-Shirt', price: 29.99 },
                { name: 'Vibe Hoodie', price: 49.99 },
                { name: 'Vibe Cap', price: 19.99 },
                { name: 'Vibe Sneakers', price: 79.99 },
                { name: 'Vibe Water Bottle', price: 14.99 },
            ];
            products = await Product.insertMany(mockProducts);
        }
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- Cart Routes ---

// GET /api/cart
router.get('/cart', async (req, res) => {
    try {
        const cartItems = await CartItem.find();
        const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        res.json({ cartItems, total });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/cart
router.post('/cart', async (req, res) => {
    const { productId, quantity } = req.body;

    try {
        // 1. Find the product details
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        // 2. Check if item is already in cart
        let cartItem = await CartItem.findOne({ productId: productId });

        if (cartItem) {
            // If yes, update quantity
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            // If no, create new cart item
            cartItem = new CartItem({
                productId: productId,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
            await cartItem.save();
        }
        res.status(201).json(cartItem);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/cart/:id
router.delete('/cart/:id', async (req, res) => {
    try {
        const cartItem = await CartItem.findById(req.params.id);
        if (!cartItem) return res.status(404).json({ message: 'Item not found in cart' });

        await cartItem.remove();
        res.json({ message: 'Item removed from cart' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- Checkout Route ---

// POST /api/checkout
router.post('/checkout', async (req, res) => {
    // Note: req.body.cartItems isn't needed if we fetch from DB
    try {
        const cartItems = await CartItem.find();
        if (cartItems.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

        // Create mock receipt
        const receipt = {
            receiptId: `VIBE-${Date.now()}`,
            items: cartItems,
            total: total.toFixed(2),
            checkoutTimestamp: new Date().toISOString()
        };
        
        // Clear the cart
        await CartItem.deleteMany({});

        // Send receipt back
        res.json(receipt);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;