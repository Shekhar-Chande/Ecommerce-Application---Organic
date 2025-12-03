const express = require("express");
const addProduct = express.Router();
const { addProductController } = require("../controllers/productController");
const upload = require('../middlewares/imageUploader')

addProduct.post("/api/addproduct", upload.single('product_image'), addProductController);

module.exports = addProduct;
