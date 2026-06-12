const express = require('express');
const wrapasync = require('../utils/wrapasync');
const router = express.Router();
const User = require('../models/user.js');
const passport = require('passport');
const { PostLogin } = require('../middlewares.js');
const UserController=require('../controllers/user.js');

router
.route('/signup')
.get(UserController.renderSignupForm)
.post(wrapasync(UserController.PostSignUP));

router
.route('/login')
.get(UserController.renderLoginForm)
.post(PostLogin,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true
}), UserController.PostLogin);

router.get("/logout",UserController.Logout);

module.exports = router;