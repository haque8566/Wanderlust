if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}
console.log(process.env.SECRET);


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodoverride = require("method-override");
const ejsMate = require("ejs-mate")
const ExpressError = require("./util/ExpressError.js");

const session = require("express-session"); 
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");

const listingsRouter = require("./route/listing.js");
const reviewsRouter = require("./route/reviews.js");
const userRouter = require("./route/user.js");

//Authentication 
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

//files
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

const db = process.env.MONGO_URL;

main().then((res)=>{
    console.log("connect DB")
}).catch((err)=>{
    console.log(err);
})
   
async function main() {
   await mongoose.connect(db);
}

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"));

app.engine('ejs',ejsMate);

app.use(express.static(path.join(__dirname,"public")));
app.use(express.static(path.join(__dirname, "public")));

//mongo session store
const store = MongoStore.create({
    mongoUrl:db ,
    crypto:{
    secret:"mysupersecretcode",
    },
    touchAfter:24*3600 ,
})

store.on("error",(err)=>{
    console.log("ERROR is mongo session store",err);
});

// session create 
const sessionOptions = {
    store: store ,
    secret:"mysupersecretcode",
    resave: false,
    saveUninitialized: false,
    cookie :{
        expires: Date.now()+ 7 *24*60*60*1000,
         maxAge : 7 *24*60*60*1000,
    },
};


// app.get("/",(req,res)=>{
//     res.send("hi,I am root");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use( new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user ; 
    next();
});

// app.get("/demouser", async (req, res) => {
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "delta-student"
//     });

//     let registeredUser = await User.register(fakeUser, "helloworld");
//     res.send(registeredUser);
// });

app.use("/listings" , listingsRouter);
app.use("/listings/:id/reviews" ,reviewsRouter );
app.use("/",userRouter);



// app.get("/testListining",async (req,res)=>{
//   let sampleListing = new listing({
//     title:"my new villa",
//     description:"by the beach",
//     price:1200,
//     location:"calangute , Goa",
//     country:"India"
//   });

//   await sampleListing.save().then((res)=>{
//     console.log(res);
//   }).catch((err)=>{
//     console.log(err);
//   })
//   console.log("sample was saved");
//   res.send("successful saved");
// });


// app.listen (8080 , ()=>{
//     console.log("http://localhost:8080/listings");
// })

// server run then open automatically open the browser but this is not use for day to day life in coding 
// const open = require("open");
// app.listen(8080, async () => {
//     const url = "http://localhost:8080/listings";

//     console.log(url);

//     await open.default(url);
// });

app.all('/{*anything}', (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next)=>{
    let{statusCode=500 , message="something went wrong"} = err;
    // res.status(statusCode).send(message);
    res.status(statusCode) .render("error.ejs",{message});
})


app.listen(8080, () => {
    console.log("http://localhost:8080/listings");
});