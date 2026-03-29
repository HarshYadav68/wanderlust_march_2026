const mongoose = require("mongoose");
const Review = require("./review");
const Schema = mongoose.Schema;
const User = require("./user");


const listingSchema = new Schema({

    title : { 
        type : String,
        required : true,
        minlength : 1,
        maxlength : 100
    },

    description : {
        type : String,
        required : true,
        minlength : 1,
        maxlength : 200
    },
    image : {
            url :{
                type : String ,
                default : "https://res.cloudinary.com/dfqifk2dc/image/upload/v1774720568/cloudinary_image_fny3dh.jpg"
            },
            fileName : String,
            
    },
    price : {
        type : Number,
        required : true,
        min : 0,
        max : 100000000000
    },
    location :  {
        type : String,
        required : true,
        minlength : 1,
        maxlength : 50
    },
    country : {
        type : String,
        required : true,
        minlength : 1,
        maxlength : 20
    },

    reviews :[{
        type : Schema.Types.ObjectId,
        ref : "Review"
    }] ,

    owner : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }

});


listingSchema.post("findOneAndDelete" , async (data)=>{
    if(data.reviews.length){
        await Review.deleteMany({_id : {$in : data.reviews } });
    }
});

const Listing = mongoose.model("Listing" , listingSchema);

module.exports = Listing;