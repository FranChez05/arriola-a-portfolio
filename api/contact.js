const EMAIL = "arriolaanafranczesca@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async function contactHandler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "Use POST to submit this form." });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ success: false, message: "This form can only be submitted from the portfolio website." });
      }
    } catch {
      return res.status(400).json({ success: false, message: "Invalid request origin." });
    }
  }

  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!name || name.length > 120 || !EMAIL_PATTERN.test(email) || email.length > 254 || !message || message.length > 5000) {
    return res.status(400).json({ success: false, message: "Enter a valid name, email, and message (up to 5,000 characters)." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio message from ${name}`,
        _template: "table"
      }),
      signal: controller.signal
    });
    const responseText = await upstream.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { success: false, message: "The email service returned an invalid response. Please try again later." };
    }

    const accepted = result.success === true || result.success === "true";
    if (!upstream.ok || !accepted) {
      const messageText = typeof result.message === "string" ? result.message : "The email service could not accept your message.";
      return res.status(502).json({ success: false, message: messageText });
    }
    return res.status(200).json({ success: true, message: result.message || "Message accepted." });
  } catch (error) {
    const messageText = error.name === "AbortError"
      ? "The email service took too long to respond. Please try again."
      : "The email service is temporarily unavailable. Please try again.";
    return res.status(502).json({ success: false, message: messageText });
  } finally {
    clearTimeout(timeout);
  }
};