const express = require("express");
const router = express.Router();
const wrapAsync = require("../util/wrapAsync.js");
const ExpressError = require("../util/ExpressError.js");
const { listingSchema } = require("../schema.js");


const {isLoggedIn, isOwner,validateListings} = require("../middleware.js");
const listing = require("../models/listing.js");
const listingController = require("../controllers/listings.js");

//clodConfing.js
const {storage} = require("../cloudConfig.js")

//files

const multer = require('multer');

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});



router.route("/new")
.post( isLoggedIn, validateListings, upload.single('listing[image][url]'), wrapAsync(listingController.create))

.get(isLoggedIn, listingController.new);


//new route 
//  router.get("/new",isLoggedIn , listingController.new);

router.route("/:id")
.get(wrapAsync(listingController.show))
.put(isLoggedIn, isOwner, validateListings,upload.single('listing[image][url]'), wrapAsync(listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync(listingController.Destory));

//Index route 
router.get("/",wrapAsync(listingController.index));


 //create Route
//  router.post("/new" , validateListings , wrapAsync(listingController.create));
//show route
// router.get("/:id",wrapAsync(listingController.show));



// edit route
router.get("/:id/edit" ,isLoggedIn,isOwner,wrapAsync(listingController.edit));


// update route
// router.put("/:id",isLoggedIn,isOwner ,validateListings, wrapAsync( listingController.update));
//DELETE route
// router.delete("/:id",isLoggedIn,isOwner ,wrapAsync( listingController.Destory));



module.exports = router;