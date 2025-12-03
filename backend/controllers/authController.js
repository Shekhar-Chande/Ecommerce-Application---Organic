const express = require("express");
const registeredUsers = require("../models/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "Organic_Products";

exports.signupUsers = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;
    const existingUser = await registeredUsers.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ message: "User Already Exist" });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const newUser = new registeredUsers({
      first_name,
      last_name,
      email,
      password: hashPassword,
      role,
    });

    const saveUser = await newUser.save();
    console.log("Account Created Successfully");

    //Token Generate
    const token = jwt.sign({ email: newUser.email }, SECRET_KEY);
    res.status(200).json({ user: newUser, token: token });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to create Account", error: err.message });
  }
};



exports.signinUsers = async (req, res)=>{
  const {email, password} = req.body
  try{

    const existingUser = await registeredUsers.findOne({email: email})
    if(!existingUser){
      console.log("User not Found");
      return res.status(400).json({message: "User not Found"})      
    }

    const matchPassword = await bcrypt.compare(password, existingUser.password);

    if(!matchPassword){
      console.log("Invalid Credential");
      return res.status(400).json({message: "Invalid Credential"}) 
    }

    const token = jwt.sign({email: existingUser.email}, SECRET_KEY)
    res.status(201).json({user: existingUser, token: token})

  }
  catch(error){
    console.log(error)
    res.status(500).json({message: 'Something Went Wrong'})
  }




}
