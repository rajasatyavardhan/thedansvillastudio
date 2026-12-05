const JOSH_CAMPAIGN_ID = "josh-dancetrotter-2027";
const JOSH_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyfMz-QxH3NsVDm5B9x7gCX9Ibk-c4o-CTc_lW983HJHHC80QPY9GptaZ7K5D3LsHwY/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const submission = req.body;
  if (!submission || typeof submission !== "object" || Array.isArray(submission)) {
    return res.status(400).json({ success: false, error: "Invalid submission" });
  }
  if (submission.website) {
    return res.status(400).json({ success: false, error: "Invalid submission" });
  }
  const isJosh = submission.campaignId === JOSH_CAMPAIGN_ID;
  if (isJosh) {
    const email = typeof submission.email === 'string' ? submission.email.trim() : '';
    if (email.length > 254 || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'Enter a valid email to receive your JOSH confirmation.' });
    }
    submission.email = email;
  }
  const scriptUrl = isJosh ? JOSH_SCRIPT_URL : process.env.GOOGLE_SCRIPT_URL;

  try {

    if (!scriptUrl) {
      return res.status(500).json({
        success: false,
        error: "GOOGLE_SCRIPT_URL is not configured"
      });
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(submission)
    });

    const result = await response.json().catch(() => null);
    if (!response.ok || result?.success !== true) {
      return res.status(502).json({
        success: false,
        error: "The registration service did not confirm this submission."
      });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Server error"
    });
  }
}
