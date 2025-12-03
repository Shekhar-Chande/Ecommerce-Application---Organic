const express = require('express')
const usersRoute = express.Router();
const {checkAccount} = require("../middlewares/authMiddleware")
const {signupUsers, signinUsers} = require("../controllers/authController")


usersRoute.post('/api/usersignup', checkAccount,  signupUsers)
usersRoute.post('/api/usersignin', checkAccount,  signinUsers)


module.exports = usersRoute
