const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        minlength : 8,
        maxlength : 40,
    }
});

userSchema.plugin(passportLocalMongoose);
 


// user account delete feature
userSchema.post("findOneAndDelete", async (user) => {
    // Step 1: Us user ki saari listings dhundho
    const listings = await Listing.find({ owner: user._id });

    // Step 2: Har listing ke reviews delete karo
    for(let listing of listings) {
        if(listing.reviews.length) {
            await Review.deleteMany({ _id: { $in: listing.reviews } });
        }
    }

    // Step 3: Ab saari listings delete karo
    await Listing.deleteMany({ owner: user._id });
});



const User = mongoose.model("User" , userSchema);

module.exports = User;