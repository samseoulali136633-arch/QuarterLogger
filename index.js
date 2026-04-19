const express = require("express");
const app = express();

app.use(express.json());

// 🔐 optional security key (recommended)
const API_KEY = "my-secret-key";

// 🔥 Roblox endpoint
app.post("/api/log", async (req, res) => {
    try {
        // basic protection (optional but good)
        if (req.headers.authorization !== API_KEY) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        const data = req.body;

        console.log("LOG RECEIVED:", data);

        // send to Discord webhook
        await fetch(process.env.WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                content: `🎮 **Roblox Log**
👤 Player: ${data.player}
📡 Event: ${data.event}
⏱ Time: ${new Date().toISOString()}`
            })
        });

        res.json({ success: true });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// Render uses dynamic port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
