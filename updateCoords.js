const mongoose = require("mongoose");
const Listing = require("./models/listing");

mongoose.connect("mongodb://127.0.0.1:27017/Wayfare");

async function updateCoords() {
    try {

        const result = await Listing.updateMany(
            {},
            {
                $set: {
                    latitude: 26.4499,
                    longitude: 80.3319
                }
            }
        );

        console.log(result);
        console.log("Coordinates Updated Successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        mongoose.connection.close();
    }
}

updateCoords();