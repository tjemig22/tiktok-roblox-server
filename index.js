const express = require("express");
const app = express();

app.use(express.json());

// Store last gift received
let lastGift = null;

// TikFinity will send data here
app.post("/gift", (req, res) => {
    console.log("Gift received:", req.body);

    lastGift = req.body;

    res.sendStatus(200);
});

// Roblox will check this endpoint later
app.get("/latest", (req, res) => {
    res.json(lastGift || {});
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});