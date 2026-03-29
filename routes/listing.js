const express = require("express");
const router = express.Router();
const validateListing = require("../Utilities/validateListings");
const asyncWrap = require("../Utilities/asyncWrap");
const {isLoggedIn} = require("../Utilities/isloggedIn");
const listingOwner = require("../Utilities/listingOwner");
const {indexRoute , newRoute , createRoute , showRoute , editRoute ,updateRoute ,deleteRoute} = require("../controllers/listing");
const multer  = require('multer');
const {cloudinary , storage} = require("../cloudConfig");
const upload = multer({ storage })



// 1.All + CREATE
router.route("/")
.get(asyncWrap(indexRoute))
.post(upload.single("image"), isLoggedIn, validateListing, asyncWrap(createRoute));


// 2.new post
router.get("/new",isLoggedIn,newRoute)


// 3. SHOW + UPDATE + DELETE
router.route("/:id")
.get(asyncWrap(showRoute))
.patch(upload.single("listing[image]"),isLoggedIn,listingOwner,validateListing,asyncWrap( updateRoute))
.delete(isLoggedIn,listingOwner,asyncWrap( deleteRoute));


// 4.Patch
router.get("/:id/edit",isLoggedIn,listingOwner,asyncWrap(editRoute));


module.exports = router;

















