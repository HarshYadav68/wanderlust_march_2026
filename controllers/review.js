const Review = require("../Models/review");
const Listing = require("../Models/listing");

const createRoute = async(req,res)=>{
    let {listingId} = req.params;
    let listing1 = await Listing.findById(listingId);


    let review1 = new Review(req.body.review);
    review1.owner = req.user._id;
    await review1.save();

    listing1.reviews.push(review1);
    await listing1.save();

    req.flash("success" , "Created successfully");
    res.redirect(`/listings/${listingId}`);
}

const editRoute = async(req,res)=>{
    let {listingId , reviewId} = req.params;
    let getReview = await Review.findById(reviewId);
    if(!getReview){
        throw new ExpressError(404 , "Invalid request.");
    }
    res.render("editReview.ejs" , {listingId,getReview});
}

const updateRoute = async(req,res)=>{
    let {listingId , reviewId} = req.params;
    
    let updateReview = await Review.findByIdAndUpdate(reviewId, {...req.body.review} ,{runValidators : true});
    if(!updateReview){
        throw new ExpressError(400 ,"Invalid request;");
    }
    req.flash("success" , "Created successfully");
    res.redirect(`/listings/${listingId}`);
}

const deleteRoute = async(req,res)=>{
    let {listingId , reviewId} = req.params;
    let updateListing = await Listing.findByIdAndUpdate(listingId,{ $pull : {reviews :reviewId} } ,{runValidators : true});
    if(!updateListing){
        throw new ExpressError(404,"Invalid request");
    }
    let  deleteReivew = await Review.findByIdAndDelete(reviewId);
    if(!deleteReivew){
        throw new ExpressError(404 , "Invalid request.");
    }

    res.redirect(`/listings/${listingId}`);

}



module.exports = { createRoute,editRoute , updateRoute , deleteRoute };