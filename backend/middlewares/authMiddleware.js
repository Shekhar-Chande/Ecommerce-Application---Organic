const express = require("express");

exports.checkAccount = (req, res, next) => {
  if (!req.body) {
    console.log("Cannot send empty data");
  }

  for (const key in req.body) {
    if (typeof req.body[key] === "string") {
      req.body[key] = req.body[key].toLowerCase();
    }
  }
  next();
};
