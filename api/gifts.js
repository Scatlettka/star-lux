export default async function handler(req, res) {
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

    return res.status(200).json(data.result.gifts);
  } catch (error) {
    return res.status(500).json({
      error: "Could not load gifts"
    });
  }
}
