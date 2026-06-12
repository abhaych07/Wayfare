const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("./models/listing");

mongoose.connect("mongodb://127.0.0.1:27017/Wayfare");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function geocodeListings() {
    try {

        // Only fetch listings without coordinates
        const listings = await Listing.find({
            $or: [
                { latitude: { $exists: false } },
                { longitude: { $exists: false } },
                { latitude: null },
                { longitude: null }
            ]
        });

        console.log(`Found ${listings.length} listings to geocode\n`);

        for (let listing of listings) {

            const address =
                `${listing.title}, ${listing.location}, ${listing.country}`;

            try {

                console.log(`Geocoding: ${address}`);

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

                if (response.data.length > 0) {

                    listing.latitude = parseFloat(response.data[0].lat);
                    listing.longitude = parseFloat(response.data[0].lon);

                    await listing.save();

                    console.log(
                        `✓ Updated ${listing.title}`
                    );

                    console.log(
                        `  Lat: ${listing.latitude}, Lng: ${listing.longitude}\n`
                    );

                } else {

                    console.log(
                        `✗ No coordinates found for ${listing.title}\n`
                    );
                }

                // IMPORTANT: avoid Nominatim rate limits
                await sleep(2000);

            } catch (err) {

                console.log(
                    `✗ Error for ${listing.title}: ${err.message}\n`
                );

                // wait before continuing
                await sleep(3000);
            }
        }

        console.log("\nAll listings processed!");

    } catch (err) {

        console.error(err);

    } finally {

        mongoose.connection.close();
    }
}

geocodeListings();