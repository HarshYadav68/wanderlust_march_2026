const reviewSchema = require("../reviewSchema");
const ExpressError = require("./expressError");

const validateReview = (req,res,next)=>{
    let result = reviewSchema.validate(req.body);
    if(result.error){
        throw new ExpressError(404,result.error.details[0].message);
    }else{
        next();
    }
}

module.exports = validateReview;