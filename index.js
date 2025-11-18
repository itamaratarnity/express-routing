const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

// Body parser to parse JSON
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routers
const mainRouter = require("./routes/main");
const authRouter = require("./routes/auth");
const productsRouter = require("./routes/products");
const billingRouter = require("./routes/billing");

// Use routers
app.use("/", mainRouter);
app.use("/auth", authRouter);
app.use("/products", productsRouter);
app.use("/billing", billingRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
