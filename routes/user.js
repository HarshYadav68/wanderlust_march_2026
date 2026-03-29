const express = require("express");
const router = express.Router();
const asyncWrap = require("../Utilities/asyncWrap");
const passport = require("passport");
const {redirectUrl} = require("../Utilities/isloggedIn");
const {signUpRoute , postSignUpRoute , loginFormRoute , loginRoute , logoutRoute} = require("../controllers/user");

// SIGNUP_FORM + SIGNUP 
router.route("/signUp")
.get(asyncWrap(signUpRoute))
.post(asyncWrap(postSignUpRoute));


// LOGIN_FORM + LOGIN
router.route("/login")
.get(asyncWrap(loginFormRoute))
.post(redirectUrl ,passport.authenticate("local" , {failureRedirect : "/users/login" , failureFlash : true}) , asyncWrap(loginRoute));


// LOGOUT
router.get("/logout" , logoutRoute)


module.exports = router;
