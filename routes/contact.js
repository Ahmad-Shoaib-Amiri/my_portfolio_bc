const express = require("express");
const nodemailer = require("nodemailer");
const Message = require("../models/Message");

const router = express.Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendNotificationEmail(message) {
  // Skip silently if SMTP isn't configured — contact form still works,
  // messages are just read from MongoDB / the admin route instead.
  if (!process.env.SMTP_HOST || !process.env.CONTACT_TO_EMAIL) return;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO_EMAIL,
    replyTo: message.email,
    subject: `New message from ${message.name}`,
    text: message.message,
  });
}

// POST /api/contact
router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are all required" });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address" });
    }

    const saved = await Message.create({ name, email, message });

    // Best-effort — a failed email should never fail the request, since
    // the message is already safely stored in MongoDB.
    sendNotificationEmail(saved).catch((err) =>
      console.error("Contact email failed to send:", err.message)
    );

    res.status(201).json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
