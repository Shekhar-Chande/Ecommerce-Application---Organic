const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    seller_email: {type: String, required: true},
    product_name: {type: String, required: true},
    product_stock: {type: Number, required: true},
    product_price: {type: Number, required: true},
    product_description: {type: String, required: true},
    product_image: {type: String, required: true},
    product_category: {type: String, required: true},
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Products", productSchema)