import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ⚡ Nodemailer SMTP Setup (Gmail)
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.SENDER_EMAIL, // <-- Replace with your Gmail
//     pass: process.env.EMAIL_PASSWORD, // <-- Replace with Gmail App Password
//   },
// });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// ⚡ API Endpoint for contact form
app.post("/send-email", async (req, res) => {
  const { name, contact, service, message } = req.body;

  if (!name || !contact || !service || !message) {
    return res
      .status(400)
      .json({ success: false, msg: "All fields are required" });
  }

  const mailOptions = {
    // from: "ks6024108@gmail.com", // sender email
    to: "kunalsingh00523@gmail.com", // receiver email (your inbox)
    subject: `New Contact Form Submission - ${service}`,
    text: `
You have a new client inquiry:

Name: ${name}
Contact: ${contact}
Service: ${service}

Message:
${message}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, msg: "Email sent successfully!" });
  } catch (error) {
    console.error("Email sending error:", error);
    res
      .status(500)
      .json({ success: false, msg: "Failed to send email", error });
  }
});

// ⚡ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
