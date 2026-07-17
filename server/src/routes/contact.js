import { Router } from "express";
import { sendContactEmail } from "../mailer.js";

const router = Router();

router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }

  try {
    await sendContactEmail({ name, email, phone, message });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Failed to send contact email:", err.message);
    res.status(502).json({ error: "Could not send your message right now. Please try again later." });
  }
});

export default router;
