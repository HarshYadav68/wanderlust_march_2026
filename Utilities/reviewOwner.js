const Review = require("../Models/review");

const reviewOwner = async (req,res,next)=>{
    let {listingId,reviewId} = req.params;
   let review1 =  await Review.findById(reviewId);
    if( req.user &&  !review1.owner.equals(req.user._id) ){
        req.flash("error" , "Your are not the owner.");
        return res.redirect(`/listings/${listingId}`);
    }

    next();
}


module.exports = reviewOwner;