const express = require("express");
const router = express.Router();

// Main page
router.get("/", (req, res) => {
    res.send(`
        <html>
            <head>
                <title>App Status</title>
                <style>
                    body { background: #f2f2f2; font-family: Arial; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                    .box { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); text-align: center; font-size: 24px; color: #333; }
                    .emoji { font-size: 40px; }
                </style>
            </head>
            <body>
                <div class="box">
                    <div class="emoji">🚀</div>
                    <div>Application is <strong>ONLINE</strong></div>
                </div>
            </body>
        </html>
    `);
});

// About page
router.get("/about", (req, res) => {
    res.send(`
        <html>
            <head>
                <title>About This App</title>
                <style>
                    body { background: #e0f7fa; font-family: Arial; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                    .box { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); text-align: center; font-size: 20px; color: #00796b; max-width: 500px; }
                    h1 { margin-bottom: 20px; }
                    p { line-height: 1.6; }
                </style>
            </head>
            <body>
                <div class="box">
                    <h1>About This App</h1>
                    <p>This is a demo Express.js application with multiple routers:</p>
                    <ul style="text-align:left;">
                        <li><strong>/auth</strong> - Login and register endpoints</li>
                        <li><strong>/products</strong> - Search for products</li>
                        <li><strong>/billing</strong> - Buy and cancel orders</li>
                    </ul>
                    <p>Built with Node.js, Express, and JSON APIs. 🚀</p>
                </div>
            </body>
        </html>
    `);
});

module.exports = router;
