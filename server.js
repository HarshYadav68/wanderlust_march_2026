require('dotenv').config();
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./Utilities/expressError");
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user.js");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;;
const flash = require('connect-flash');
const passport = require("passport");
const User = require("./Models/user.js");


const dbUrl = process.env.MONGO_ATLAS;

main()
.then(()=>{
    console.log("Connected with mongodb")
})
.catch((err)=>{
    console.log("DB ERROR : ", err);
})



async function main(){
   await mongoose.connect(dbUrl);
}

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,"/public")));

app.engine("ejs",ejsMate);
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"/views"));
 

const store =  MongoStore.create({
    mongoUrl : dbUrl,
    crypto :{
        secret : process.env.SECRET,
    },
    touchAfter: 24 * 3600
})

const options = {
    store ,
    secret :process.env.SECRET,
    saveUninitialized : true,
    resave : false,
    cookie : {
        expires : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    },
} 

app.use(session(options));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.use("/listings" , listingRouter);                    // listing routes
app.use("/listings/:listingId/reviews" , reviewRouter);  // review routes
app.use("/users" , userRouter);                           // user routes



// 404 handler
app.use((req,res,next)=>{
    return next(new ExpressError(404 , "Unuthorized"));
})

process.on('uncaughtException', (err) => {
    console.error('FULL ERROR:', err.stack); 
});

// Universal error handler
app.use((err, req, res, next) => {
    console.error('FULL ERROR:', err.stack); 
    let {status = 500, message = "Some error occurred"} = err;
    res.status(status).render("error.ejs", {message});
});

let port = 8080;
app.listen(port, ()=>{
    console.log(`Listening to port ${port}`);
})




