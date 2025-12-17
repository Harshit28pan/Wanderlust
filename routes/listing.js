const express= require("express");
const router = express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn , isOwner , validateListing}= require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


//router.route , ye same path wale route ko ek sath likhne aur use krne ke liye

//index and create route together
router
   .route("/")
   .get(wrapAsync(listingController.index))
   .post(isLoggedIn ,upload.single("listing[image]") , validateListing , wrapAsync( listingController.createListing ));

//NEW ROUTE
router.get("/new" ,isLoggedIn , listingController.renderNewForm);

//show , delete , update route together
router
    .route("/:id")
    .get(wrapAsync (listingController.showListing))
    .put(isLoggedIn ,isOwner ,upload.single("listing[image]") , validateListing , wrapAsync (listingController.updateListing))
    .delete(isLoggedIn ,isOwner , wrapAsync (listingController.destroyListing )
);

//EDIT ROUTE
router.get("/:id/edit" ,isLoggedIn,isOwner , wrapAsync (listingController.renderEditform));

module.exports = router ;



//INDEX ROUTE
//router.get("/" ,wrapAsync(listingController.index));

//CREATE ROUTE

//try catch mein error handle krna db ka server error

// app.post("/listings" , async (req,res,next) => {
//     try{
//     let newListing=new Listing(req.body.listing) ;
//     await newListing.save();
//     res.redirect("/listings");
//     }catch(err){
//         next(err);
//     }
// });

//same chiz ko wrapAsync se krna

//router.post("/" ,isLoggedIn , validateListing ,  wrapAsync( listingController.createListing ));

//UPDATE ROUTE

//router.put("/:id" ,isLoggedIn ,isOwner , validateListing , wrapAsync (listingController.updateListing));

//DELETE ROUTE

//router.delete("/:id" ,isLoggedIn ,isOwner , wrapAsync (listingController.destroyListing ));

//SHOW ROUTE

//router.get("/:id", wrapAsync (listingController.showListing));

