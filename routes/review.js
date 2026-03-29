const express = require("express");
const router = express.Router({mergeParams : true});
const validateReview = require("../Utilities/validatReview");
const asyncWrap = require("../Utilities/asyncWrap");
const Review = require("../Models/review");

const ExpressError = require("../Utilities/expressError");
const {isLoggedIn} = require("../Utilities/isloggedIn");
const reviewOwner = require("../Utilities/reviewOwner");
const {createRoute , editRoute , updateRoute , deleteRoute} = require("../controllers/review");




// 1. post
router.post("/",isLoggedIn,validateReview,asyncWrap(createRoute));


// 2. update the review
router.get("/:reviewId/edit" , isLoggedIn,reviewOwner,asyncWrap(editRoute));


// UPDATE + DELETE
router.route("/:reviewId")
.patch(isLoggedIn,reviewOwner,validateReview,asyncWrap(updateRoute))
.delete(isLoggedIn,reviewOwner,asyncWrap(deleteRoute));




module.exports = router;