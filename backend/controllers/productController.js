const express = require("express");
const Product = require("../models/productSchema.js");
const cloudinary = require("cloudinary").v2;

exports.addProductController = async (req, res) => {
  //  if (!req.file || !req.body) {
  //   console.log("Cannot send empty data");
  //   return res.status(400).json({ message: "No data provided" });
  // }

  console.log(req.body);

  try {
    const {
      seller_email,
      product_name,
      product_stock,
      product_price,
      product_description,
      product_category,
    } = req.body;

    const result = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
      {
        folder: "organic",
      }
    );

    console.log("result:", result);
    const imageUrl = result.secure_url;

    const newProduct = new Product({
      seller_email,
      product_name,
      product_stock,
      product_price,
      product_description,
      product_image: imageUrl,
      product_category,
    });

    const saveProduct = await newProduct.save();
    console.log("Product Added Successfully");

    res.status(201).json({
      message: "Product published successfully",
      product: saveProduct,
    });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to publish product", error: error.message });
  }
};


exports.getProductController = async (req, res) =>{

  try {
      const fetchedProduct = await Product.find();
      res.status(200).json({
        message: "Success",
        data: {
          fetchedProduct,
        },
      });


  } catch (error) {
     res.status(400).json({
      message: "Failed to fetch products",
      error: error.message,
    });
  }



}