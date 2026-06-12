const mongoose = require('mongoose');
const Listing = require('../models/listing');
const initdata = require('./data.js');

const dbURL="mongodb+srv://AbhayMongo:MO6uBGyAHZPYBDNV@cluster0.hxpgdov.mongodb.net/?appName=Cluster0"

main().then(() => {
    console.log('Database connection established');
}).catch(err => {
    console.error('Database connection error:', err);
});

async function main() {
    await mongoose.connect(dbURL);
}

const initdb = async () => {
    await Listing.deleteMany({});
    // console.log('Existing listings cleared');
    initdata.data=initdata.data.map((obj)=>({...obj,owner:'69e0f2b8c344073b5b53cf73'}));
    await Listing.insertMany(initdata.data);
    console.log('Database initialized with sample data');
};

initdb();