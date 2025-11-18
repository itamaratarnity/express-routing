const express = require("express");
const router = express.Router();

// POST /billing/buy
router.post("/buy", (req, res) => {
    const { product } = req.body;

    if (!product) {
        return res.status(400).json({ message: "Missing product" });
    }

    const fakeOrderId = "order_" + Math.floor(Math.random() * 100000);

    res.json({
        message: "Purchase completed",
        orderId: fakeOrderId,
        product
    });
});

// POST /billing/cancel
router.post("/cancel", (req, res) => {
    const { orderId } = req.body;

    if (!orderId) {
        return res.status(400).json({ message: "Missing orderId" });
    }

    res.json({
        message: "Order cancelled",
        orderId
    });
});

module.exports = router;
