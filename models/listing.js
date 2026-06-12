const mongoose = require('mongoose');
const reviews = require('./reviews');
const Review = require('./reviews');
const User=require('./user');

const listingSchema = new mongoose.Schema({
    title: { 
        type: String,
        required: true 
    },
    description: {
        type: String, 
        // required: true 
    },
    image:{
        url:String,
        filename:String
    },
    price: { 
        type: Number, 
        min: 0,
        // required: true 
    },
    location: { 
        type: String, 
        // required: true 
    },
    country:{ 
        type: String,  
    },
    latitude: {
    type: Number
    },
    longitude: {
    type: Number
    },
    reviews:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

listingSchema.post('findOneAndDelete', async function(doc){
    if(doc){
        await Review.deleteMany({_id: {$in: doc.reviews}});
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;