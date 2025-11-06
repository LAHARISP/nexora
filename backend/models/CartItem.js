// models/CartItem.js
const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    name: String, // Denormalize for easier access
    price: Number, // Denormalize
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
    }
});

module.exports = mongoose.model('CartItem', CartItemSchema);