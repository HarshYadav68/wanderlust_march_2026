const User = require("../Models/user");

const signUpRoute = async (req,res)=>{
    res.render("user/signUp.ejs");
}

const postSignUpRoute = async(req, res) => {
    try {
        let {username, email, password} = req.body;
        const user1 = new User({username, email});
        const registeredUser = await User.register(user1, password);

        req.login(registeredUser, (err) => {
            if(err) {
                req.flash("error", "Something went wrong.");
                return res.redirect('/users/signUp');
            }
            req.flash("success", "Welcome to Wanderlust!");
            return res.redirect("/listings"); 
        });

        return; 
        
    } catch(err) {
        req.flash("error", "Invalid request, try again.");
        return res.redirect('/users/signUp'); 
    }
}



const loginFormRoute = async(req,res)=>{
    res.render("user/login.ejs");
}

const loginRoute = async (req,res)=>{
    req.flash("success" , "Login successfully");
    let url = res.locals.redirectUrl || "/listings";
    res.redirect(url);
}

const logoutRoute = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success" , "logout successfully.");
        res.redirect("/listings");
    });

}


module.exports = {signUpRoute , postSignUpRoute , loginFormRoute , loginRoute , logoutRoute};