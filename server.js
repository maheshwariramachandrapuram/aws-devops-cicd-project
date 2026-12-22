
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>DevOps Automation Project</h1>
        <h2>Application is running successfully!</h2>
        <p>Node.js + Express + Docker + AWS</p>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        message: "Application is running"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
