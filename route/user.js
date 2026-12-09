const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../util/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");

const userController = require("../controllers/user.js");

router.route("/signup")
.get( userController.renderSignupForm)
.post( wrapAsync(userController.signup));


// router.get("/signup" , userController.renderSignupForm);
// router.post("/signup" , wrapAsync(userController.signup));


router.route("/login")
.get(userController.renderLogInForm)
.post(saveRedirectUrl,passport.authenticate("local" , {failureRedirect:'/login' , failureFlash:true}),userController.Login);


// login form 
// router.get("/login" ,userController.renderLogInForm);

//login with the help of passport
// router.post("/login",saveRedirectUrl,passport.authenticate("local" , {failureRedirect:'/login' , failureFlash:true}),userController.Login);


//Logout
router.get("/logout",userController.Logout);




module.exports = router;