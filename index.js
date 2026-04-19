const express = require("express");
const app = express();

app.use(express.json());

// 🔥 your endpoint
app.post("/api/log", (req, res) => {
    console.log("LOG RECEIVED:", req.body);

    res.json({ success: true });
});

// Render uses this port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
