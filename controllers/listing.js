const Listing = require('../models/listing');
const axios = require("axios");

module.exports.index=async (req, res) => {
    const listings = await Listing.find({});
    res.render('listings/index.ejs', {listings});
}

module.exports.newListing=(req, res) => {
    res.render('listings/new.ejs');
}

module.exports.createListing = async (req, res) => {

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);

    newListing.image = { url, filename };
    newListing.owner = req.user._id;

    // Create address string
    let address = `${newListing.location}, ${newListing.country}`;

    // Geocode using Nominatim
    const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
            params: {
                q: address,
                format: "json",
                limit: 1
            },
            headers: {
                "User-Agent": "Wayfare-App"
            }
        }
    );

    if(response.data.length > 0){
        newListing.latitude = parseFloat(response.data[0].lat);
        newListing.longitude = parseFloat(response.data[0].lon);
    }

    await newListing.save();

    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.showListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: 'reviews', populate: { path: 'author' } }).populate('owner');

    // if (!listing) {
    //     throw new ExpressError(404, "Listing not found");
    // }
    if(!listing){
        req.flash('error', 'Listing not found!');
        return res.redirect('/listings');

    }
    console.log(listing);

    res.render('listings/show.ejs', { listing });
}

module.exports.editListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if(!listing){
        req.flash('error', 'Listing not found!');
        return res.redirect('/listings');

    }
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash('error', 'You Are Not The Owner O This Listing!');
        return res.redirect(`/listings/${id}`);
    }
console.log("Original URL:", listing.image.url);
    let originalImage=listing.image.url;
    originalImage = originalImage.replace(
    "/upload",
    "/upload/w_100,h_100,c_fill");
    req.flash('success', 'Listing edited successfully!');

    res.render('listings/edit.ejs', { listing,originalImage });
}

module.exports.updateListing=async (req, res) => {
    if(!req.body.listing) {
        throw new ExpressError(400,"Invalid Listing Data");
    }
    const {id} = req.params;
    let listing=await Listing.findByIdAndUpdate(id, {...req.body.listing});
    if(typeof req.file !== 'undefined'){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
    req.flash('success', 'Listing updated successfully!'); 
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing=async (req, res) => {
    const {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash('success', 'Listing deleted successfully!');
    res.redirect('/listings');
}