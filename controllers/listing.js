const Listing = require("../Models/listing");


const indexRoute  = async (req,res)=>{
        let datas = await Listing.find();
        res.render("index.ejs", {datas} );
}

const newRoute = async(req,res)=>{ 
    res.render("new.ejs");
}

const createRoute = async (req,res)=>{
        let list1 = new Listing(req.body.listing);
        list1.owner = req.user._id;
        list1.image = {                      
        url: req.file.path,
        fileName: req.file.filename      
         };
        await list1.save();
        req.flash("success" , "Created successfully");
        res.redirect("/listings");
}

const showRoute = async(req,res)=>{
        let {id} = req.params;
        let data = await Listing.findById(id).populate({path : "reviews" , populate : {path : "owner"}}).populate("owner");
        // console.log(data);
        if(!data){    
            req.flash("error" , "Listing does not exist");
            return res.redirect("/listings");
        }
        res.render("show.ejs", {data});
}

const editRoute = async(req,res)=>{
        let {id} = req.params;
        let data = await Listing.findById(id);
        if(!data){
            req.flash("error" , "Listing does not exist");
            return res.redirect("/listings");
        }
        res.render("edit.ejs" , {data});  
}

const updateRoute = async(req,res)=>{
        let {id} = req.params;
        let updateListing = await Listing.findByIdAndUpdate(id , {...req.body.listing} , {runValidators:true});

        if(typeof req.file !=  "undefined"){
           updateListing.image = {                      
                url: req.file.path,
                fileName: req.file.filename      
           };
        }
        

        await updateListing.save();

        if(!updateListing){
            req.flash("error" , "Listing does not exist");
            return res.redirect("/listings");
        }
        req.flash("success" , "Updated successfully");
        res.redirect("/listings");
}

const deleteRoute = async (req,res)=>{
        let {id} = req.params;
        let delelteListing = await Listing.findByIdAndDelete(id);
        if(!delelteListing){
            req.flash("error" , "Listing does not exist");
            return res.redirect("/listings");
        }
        req.flash("success" , "Deleted successfully");
        res.redirect("/listings");
}


module.exports = {indexRoute , newRoute , createRoute , showRoute , editRoute ,updateRoute ,deleteRoute};