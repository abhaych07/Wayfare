const sampleListings = [
    {
    title: "The Landmark Towers",
    description: "One of Kanpur's most well-known luxury hotels located on The Mall Road.",
    image: {
        filename: "landmark_towers_kanpur",
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    },
    price: 6500,
    location: "Kanpur",
    country: "India"
},
{
    title: "The Pristine Hotel",
    description: "Modern business hotel offering premium rooms and dining facilities.",
    image: {
        filename: "pristine_hotel_kanpur",
        url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
    },
    price: 4500,
    location: "Kanpur",
    country: "India"
},
{
    title: "Regenta Central The Crystal",
    description: "Popular upscale hotel in Harsh Nagar with rooftop dining and banquet facilities.",
    image: {
        filename: "regenta_crystal_kanpur",
        url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
    },
    price: 5000,
    location: "Kanpur",
    country: "India"
},
{
    title: "Hotel Royal Cliff",
    description: "Premium hotel near Moti Jheel known for comfortable stays and events.",
    image: {
        filename: "royal_cliff_kanpur",
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    },
    price: 4200,
    location: "Kanpur",
    country: "India"
},
{
    title: "Best Western Bliss",
    description: "Business-class hotel with modern amenities in Harsh Nagar.",
    image: {
        filename: "best_western_bliss_kanpur",
        url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c"
    },
    price: 4800,
    location: "Kanpur",
    country: "India"
},
{
    title: "Little Chef Restaurant",
    description: "A famous restaurant in Civil Lines serving Indian, Chinese and Continental cuisine.",
    image: {
        filename: "little_chef_kanpur",
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    },
    price: 1200,
    location: "Kanpur",
    country: "India"
},
{
    title: "Pinch of Spice",
    description: "Popular fine dining restaurant known for North Indian and Mughlai dishes.",
    image: {
        filename: "pinch_of_spice_kanpur",
        url: "https://images.unsplash.com/photo-1552566626-52f8b828add9"
    },
    price: 1500,
    location: "Kanpur",
    country: "India"
},
{
    title: "Khidmat Restaurant",
    description: "Fine dining destination in Civil Lines with premium Indian cuisine.",
    image: {
        filename: "khidmat_restaurant_kanpur",
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    },
    price: 1800,
    location: "Kanpur",
    country: "India"
},
{
    title: "Good Food Restaurant",
    description: "Well-known family restaurant serving North Indian and Chinese food.",
    image: {
        filename: "good_food_kanpur",
        url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b"
    },
    price: 800,
    location: "Kanpur",
    country: "India"
},
{
    title: "DERA Restaurant",
    description: "Popular dining spot offering authentic North Indian cuisine.",
    image: {
        filename: "dera_restaurant_kanpur",
        url: "https://images.unsplash.com/photo-1559339352-11d035aa65de"
    },
    price: 1400,
    location: "Kanpur",
    country: "India"
},
    {
    title: "Hotel Royal Cliff",
    description: "Premium hotel offering luxurious rooms and fine dining facilities.",
    image: {
        filename: "royal_cliff_kanpur",
        url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c"
    },
    price: 4200,
    location: "Kanpur",
    country: "India"
},
{
    title: "Best Western Bliss",
    description: "Comfortable stay with modern amenities and conference facilities.",
    image: {
        filename: "best_western_bliss",
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    },
    price: 3200,
    location: "Kanpur",
    country: "India"
},
{
    title: "Hotel Mandakini Royale",
    description: "Elegant hotel known for excellent hospitality and spacious rooms.",
    image: {
        filename: "mandakini_royale",
        url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791"
    },
    price: 2900,
    location: "Kanpur",
    country: "India"
},
{
    title: "The Terrace Restaurant",
    description: "Rooftop dining experience with delicious Indian cuisine.",
    image: {
        filename: "terrace_restaurant",
        url: "https://images.unsplash.com/photo-1559339352-11d035aa65de"
    },
    price: 1800,
    location: "Kanpur",
    country: "India"
},
{
    title: "Barbeque Nation",
    description: "Famous buffet restaurant offering live grills and unlimited food.",
    image: {
        filename: "barbeque_nation_kanpur",
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    },
    price: 2000,
    location: "Kanpur",
    country: "India"
},
{
    title: "Mocha Restaurant",
    description: "Trendy restaurant serving continental and Italian dishes.",
    image: {
        filename: "mocha_restaurant",
        url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b"
    },
    price: 1700,
    location: "Kanpur",
    country: "India"
},
{
    title: "Hotel Gagan Plaza",
    description: "Budget-friendly hotel with comfortable accommodation.",
    image: {
        filename: "gagan_plaza",
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427"
    },
    price: 1800,
    location: "Kanpur",
    country: "India"
},
{
    title: "Status Club Resort",
    description: "Luxury resort with swimming pool, banquet halls and restaurants.",
    image: {
        filename: "status_club_resort",
        url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
    },
    price: 5000,
    location: "Kanpur",
    country: "India"
},
{
    title: "Waterside Restaurant",
    description: "Family-friendly restaurant offering multi-cuisine dishes.",
    image: {
        filename: "waterside_restaurant",
        url: "https://images.unsplash.com/photo-1515669097368-22e68427d265"
    },
    price: 1400,
    location: "Kanpur",
    country: "India"
},
{
    title: "Hotel Vijay Intercontinental",
    description: "Business-class hotel with premium rooms and event facilities.",
    image: {
        filename: "vijay_intercontinental",
        url: "https://images.unsplash.com/photo-1455587734955-081b22074882"
    },
    price: 3600,
    location: "Kanpur",
    country: "India"
}
];

module.exports = { data: sampleListings };
