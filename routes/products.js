const express = require("express");
const router = express.Router();

// Fake product list
var PRODUCTS = [
    { name: "iPhone 16", image: "iphone.jpg", price: 1200 },
    { name: "Laptop Pro", image: "laptop.jpg", price: 2200 },
    { name: "Bluetooth Speaker", image: "speaker.jpg", price: 150 },
    { name: "Sony Headphones", image: "sony.jpg", price: 300 }
];

// GET /products/search?text=xxx
router.get("/search", (req, res) => {
    const text = req.query.text?.toLowerCase() || "";

    const results = PRODUCTS.filter(p =>
        p.name.indexOf(text) > -1 || p.price.toString().indexOf(text) > -1 || p.image.indexOf(text) > -1
    );

    res.json(results);
});

module.exports = router;
