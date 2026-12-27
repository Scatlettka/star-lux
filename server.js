import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("STAR LUX server is running!");
});

app.get("/api/gifts", async (req, res) => {
  const token = process.env.BOT_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "Bot token is not configured"
    });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/getAvailableGifts`
    );

    const data = await response.json();

    if (!data.ok) {
      return res.status(502).json({
        error: "Telegram API error"
      });
    }

    res.json(data.result.gifts);
  } catch (error) {
    res.status(500).json({
      error: "Could not load gifts"
    });
  }
});

app.listen(PORT, () => {
  console.log(`STAR LUX server started on port ${PORT}`);
});
