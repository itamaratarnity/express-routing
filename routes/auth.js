const express = require("express");
const router = express.Router();

// POST /auth/login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    console.log("Received JSON:", req.body);

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    if (email !== "admin@gmail.com" || password !== "1234") {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    return res.json({
        message: "Login success",
        user: {
            email,
            token: "fake-jwt-token-123"
        }
    });
});

// POST /auth/register
router.post("/register", (req, res) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ message: "Missing fields" });
    }

    return res.json({
        message: "User registered",
        user: { email, name }
    });
});

module.exports = router;
