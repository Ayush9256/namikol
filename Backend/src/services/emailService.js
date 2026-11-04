const sendEmail = async ({
  to,
  subject,
  text,
  html,
}) => {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "NAMIKOL <support@namikol.com>",
        to: [to],
        subject,
        text,
        html,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || result.error || `Resend API error: ${response.status}`
      );
    }

    console.log(`Email sent successfully through Resend: ${result.id}`);

    return result;
  } catch (error) {
    console.error("Email sending error:", error.message);
    throw error;
  }
};

module.exports = {
  sendEmail,
};
