const express = require("express");
const Razorpay = require("razorpay");
require('dotenv').config()

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.makePayment = async (req, res) => {
  try {
    const amount = req.body.amount;
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
    });

    return res.status(200).json({ success: true, OrderId: order.id });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error in Create Order", error: error.message });
  }
};


