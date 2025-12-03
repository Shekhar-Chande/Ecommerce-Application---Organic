const express = require("express");
const fetchProducts = express.Router();
const { getProductController } = require("../controllers/productController");

fetchProducts.get("/api/fetchProduct", getProductController);

module.exports = fetchProducts