export default async function handler(req, res) {
  const token = process.env.BOT_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "BOT_TOKEN is missing in Vercel"
    });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/getAvailableGifts`
    );

    const data = await response.json();

    return res.status(response.ok ? 200 : 502).json({
      telegram_ok: data.ok,
      telegram_error_code: data.error_code || null,
      telegram_description: data.description || null,
      gifts_count: data.result?.gifts?.length || 0
    });

  } catch (error) {
    return res.status(500).json({
      error: "Request failed",
      message: error.message
    });
  }
}
