// src/utils/sendEmail.ts
import nodemailer from "nodemailer";

export const sendEmail = async (to: string, html: string, subject = "Expense Tracker Notification") => {
  try {
    // ✅ Create transporter (Mailtrap)
    const transporter = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

    // ✅ Send the email
    await transporter.sendMail({
      from: '"Expense Tracker" <noreply@expense-tracker.com>',
      to,
      subject,
      html,
    });

    console.log(`📧 Email sent successfully to ${to}`);
  } catch (error: any) {
    console.error("❌ Error sending email:", error.message);
    throw new Error("Failed to send email");
  }
};
