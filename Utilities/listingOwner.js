const Listing = require("../Models/listing");

const isOwner = async (req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(req.user._id && (!listing.owner.equals(req.user._id) )) {
        req.flash("error" , "You are no the owner");
        return res.redirect("/listings");
    }
    next();
}

module.exports = isOwner;