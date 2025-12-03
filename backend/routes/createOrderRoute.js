const express = require("express");
const createOrder = express.Router();
const { makePayment } = require("../controllers/orderController");

createOrder.post("/api/createOrder", makePayment);

module.exports = createOrder