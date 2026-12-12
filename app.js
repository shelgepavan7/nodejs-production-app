const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Welcome to Production CI/CD Project!");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "nodejs-production-app"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
