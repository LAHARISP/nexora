// models/Product.js
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    // You can add other fields like 'image' or 'description'
});

module.exports = mongoose.model('Product', ProductSchema);