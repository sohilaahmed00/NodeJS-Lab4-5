import nodemailer from "nodemailer";
import { emailTemplate } from "./emailTemplate.js";

export const sendEmail = async (to, token) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourgmail@gmail.com",
      pass: "your-app-password"
    }
  });

  await transporter.sendMail({
    from: '"Node App" <yourgmail@gmail.com>',
    to,
    subject: "Confirm your account",
    html: emailTemplate(token)
  });
};