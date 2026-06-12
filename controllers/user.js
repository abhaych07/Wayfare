const express = require('express');
const wrapasync = require('../utils/wrapasync');
const router = express.Router();
const User = require('../models/user.js');
const passport = require('passport');
const { PostLogin } = require('../middlewares.js');

module.exports.renderSignupForm=(req, res) => {
    res.render('users/signup.ejs');
}

module.exports.PostSignUP=async (req, res) => {
    try {
        const { email,username, password } = req.body;
        const Newuser = new User({ email, username });
        const registeredUser = await User.register(Newuser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err) => {
            if (err) return next(err);

            req.flash('success', 'Welcome to Wayfare!');
            res.redirect('/listings');
        });
    } catch (error) {
        req.flash('error', error.message);
        res.redirect('/signup');
    }
}

module.exports.renderLoginForm=(req, res) => {
    res.render('users/login.ejs');
}

module.exports.PostLogin=async(req, res) => {
    req.flash('success', 'Welcome back!');
    const redirectUrl=res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);
}

module.exports.Logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","Logged Out Successfully!!");
        res.redirect("/listings");
    })
}