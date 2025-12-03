const express = require("express");
const mongoose = require("mongoose");
const usersRoute = require("./routes/userAuthRoute");
const addProduct = require("./routes/newProductRoute")
const getProduct = require("./routes/getProductRoute")
const createOrder = require("./routes/createOrderRoute")
const cloudinary = require('cloudinary').v2;
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,  
  api_secret: process.env.CLOUDINARY_API_SECRET
});


const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());

app.use(usersRoute)
app.use(addProduct)
app.use(getProduct)
app.use(createOrder)

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("Error while connecting to mongo:", err);
  });
