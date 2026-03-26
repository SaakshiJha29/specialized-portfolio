const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Nodemailer transporter configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter on startup
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email transporter error:", error.message);
    console.log("💡 Make sure you've set EMAIL_PASS in .env with a Gmail App Password");
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

// POST /send-email route
app.post("/send-email", async (req, res) => {
  const { name, message } = req.body;

  // Validation
  if (!name || !message) {
    return res.status(400).json({
      success: false,
      message: "Name and message are required.",
    });
  }

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    subject: `✨ Portfolio Message from ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; background: linear-gradient(135deg, #f5f3ff 0%, #fdf2f8 100%); border-radius: 16px;">
        <h2 style="color: #7c3aed; margin-bottom: 20px; font-size: 24px;">
          New Portfolio Message 💌
        </h2>
        <div style="background: white; border-radius: 12px; padding: 24px; box-shadow: 0 2px 12px rgba(124, 58, 237, 0.1);">
          <p style="margin: 0 0 8px 0; font-size: 13px; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px;">From</p>
          <p style="margin: 0 0 20px 0; font-size: 18px; font-weight: 600; color: #1f2937;">${name}</p>
          
          <p style="margin: 0 0 8px 0; font-size: 13px; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px;">Message</p>
          <p style="margin: 0; font-size: 16px; color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="margin-top: 20px; font-size: 12px; color: #9ca3af; text-align: center;">
          Sent from your Portfolio Contact Form
        </p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent from: ${name}`);
    res.status(200).json({
      success: true,
      message: "Email sent successfully!",
    });
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to send email. Please try again later.",
    });
  }
});

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Portfolio email server is running 🚀" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
