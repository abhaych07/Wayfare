const express = require('express');
const router = express.Router();
const Listing = require('../models/listing.js');
const wrapAsync = require('../utils/wrapasync.js');
const ExpressError=require('../utils/ExpressError.js');
const { listingSchema,reviewSchema } = require('../schema.js');
const Review=require('../models/reviews.js');
const owner=require('../models/user.js');
const { isLoggedIn,isOwner,validateListing} = require('../middlewares.js');
const ListingController=require('../controllers/listing.js');
const multer  = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage });

//new route
router.get('/new', isLoggedIn, ListingController.newListing);

router
.route('/')
.get(wrapAsync(ListingController.index))
.post(isLoggedIn, validateListing,upload.single('listing[image]'), wrapAsync(ListingController.createListing));

router
.route('/:id')
.get(wrapAsync(ListingController.showListing))
.put(isOwner, validateListing,upload.single('listing[image]'),wrapAsync(ListingController.updateListing))
.delete(isLoggedIn,isOwner, wrapAsync(ListingController.destroyListing));



//edit route
router.get('/:id/edit',isLoggedIn,isOwner, wrapAsync(ListingController.editListing));

module.exports = router;