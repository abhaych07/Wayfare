const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapasync.js');
const ExpressError=require('../utils/ExpressError.js');
const {reviewSchema } = require('../schema.js');
const Review=require('../models/reviews.js');
const Listing = require('../models/listing.js');
const {isLoggedIn,isAuthor} = require('../middlewares.js');
const ReviewController= require('../controllers/review.js');

const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',');
        throw new ExpressError(400, msg);
    }
    next();
};

//review routes
//post review route
router.post('/',isLoggedIn, validateReview,wrapAsync(ReviewController.createReview));

//delete review route
router.delete('/:reviewId',isLoggedIn,isAuthor, wrapAsync(ReviewController.destroyReview));

module.exports = router;