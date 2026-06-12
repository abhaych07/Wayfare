if(process.env.NODE_ENV !== "production"){
    require('dotenv').config();
}
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const ejs = require('ejs');
const Listing = require('./models/listing');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const wrapAsync = require('./utils/wrapasync.js');
const ExpressError=require('./utils/ExpressError.js');
const Review=require('./models/reviews.js');
const listingsRoutes=require('./routes/listings.js');
const reviewsRoutes=require('./routes/reviews.js');
const userRoutes=require('./routes/user.js');
const session=require('express-session');
const MongoStore = require('connect-mongo').default;
const flash=require('connect-flash');
const passport=require('passport');
const LocalStrategy=require('passport-local');
const User=require('./models/user.js');

// const mongoURI = 'mongodb://127.0.0.1:27017/Wayfare';
const dbURL="mongodb+srv://AbhayMongo:MO6uBGyAHZPYBDNV@cluster0.hxpgdov.mongodb.net/?appName=Cluster0"

main().then(() => {
    console.log('Database connection established');
}).catch(err => {
    console.error('Database connection error:', err);
});

async function main() {
    await mongoose.connect(dbURL);
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, "public")));
app.engine('ejs', ejsMate);

const store = MongoStore.create({
    mongoUrl: dbURL,
    crypto:{
    secret:process.env.SECRET,
    },
    touchAfter: 24 * 3600
});

store.on("error", function(e){
    console.log("Mongo Session Store Error", e);
});

const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        httpOnly:true,
        expires:Date.now()+1000*60*60*24*10,
        maxAge:1000*60*60*24*10
    }
};


app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use((req,res,next) => {
    res.locals.success=req.flash('success');
    res.locals.error=req.flash('error');
    res.locals.currUser=req.user;
    next();
});


passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// app.get('/fakeUser', async (req, res) => {
//     let fakeuser = new User({
//         email: 'fake@example.com', 
//         username: 'fakeuser'
//     });
//     let newUser = await User.register(fakeuser, 'helloworld!');
//     res.send(newUser);
// });

app.use("/listings",listingsRoutes);
app.use("/listings/:id/reviews",reviewsRoutes);
app.use("/",userRoutes);

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use((req,res,next) => {
    next(new ExpressError(404,"Page Not Found!"));
});

app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render('Error.ejs', { err });
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});