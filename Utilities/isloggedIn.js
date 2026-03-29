const isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.originalUrl = req.originalUrl;
        req.flash("error" , "User  must be loggedIn");
        return res.redirect("/users/login");
    }
    next();
}

function redirectUrl(req,res,next){
    if(req.session.originalUrl){
        res.locals.redirectUrl = req.session.originalUrl;
        delete req.session.originalUrl;
    }
    next();
}  

module.exports = {isLoggedIn , redirectUrl};