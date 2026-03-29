const listingSchema = require("../listingSchema");
const ExpressError = require("./expressError");

const validateListing = (req,res,next)=>{
    let result = listingSchema.validate(req.body);
    if(result.error){
        throw new ExpressError(400,result.error.details[0].message);
    }else{
        next();
    }
}

module.exports = validateListing;

