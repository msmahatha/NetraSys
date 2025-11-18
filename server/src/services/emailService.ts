import nodemailer from 'nodemailer';
import { config } from '../config';
import logger from '../utils/logger';
import { IContact } from '../models/Contact';

const transporter = nodemailer.createTransport({
  host: config.email.smtp.host,
  port: config.email.smtp.port,
  secure: false,
  auth: {
    user: config.email.smtp.user,
    pass: config.email.smtp.password,
  },
});

export const sendContactEmail = async (contact: IContact): Promise<void> => {
  try {
    // Email to admin
    const adminMailOptions = {
      from: `${config.email.from.name} <${config.email.from.email}>`,
      to: config.email.smtp.user,
      subject: `New Contact Form Submission from ${contact.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8b00ff;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
            <p><strong>Name:</strong> ${contact.name}</p>
            <p><strong>Email:</strong> ${contact.email}</p>
            ${contact.company ? `<p><strong>Company:</strong> ${contact.company}</p>` : ''}
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${contact.message}</p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            Received at: ${new Date(contact.createdAt).toLocaleString()}
          </p>
        </div>
      `,
    };

    // Auto-reply to user
    const userMailOptions = {
      from: `${config.email.from.name} <${config.email.from.email}>`,
      to: contact.email,
      subject: 'Thank you for contacting NETRASYS',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #8b00ff;">Thank You for Reaching Out!</h2>
          <p>Dear ${contact.name},</p>
          <p>We have received your message and appreciate you taking the time to contact us.</p>
          <p>Our team will review your inquiry and get back to you within 24 hours.</p>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your message:</strong></p>
            <p style="white-space: pre-wrap;">${contact.message}</p>
          </div>
          <p>Best regards,<br/>
          <strong>The NETRASYS Team</strong></p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            This is an automated message. Please do not reply to this email.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    logger.info(`Contact emails sent successfully for ${contact.email}`);
  } catch (error) {
    logger.error('Error sending contact email:', error);
    throw error;
  }
};

export const sendNewsletterEmail = async (
  email: string,
  subject: string,
  content: string
): Promise<void> => {
  try {
    const mailOptions = {
      from: `${config.email.from.name} <${config.email.from.email}>`,
      to: email,
      subject,
      html: content,
    };

    await transporter.sendMail(mailOptions);
    logger.info(`Newsletter email sent to ${email}`);
  } catch (error) {
    logger.error(`Error sending newsletter email to ${email}:`, error);
    throw error;
  }
};

// Generic email sending function
export const sendEmail = async (options: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}): Promise<void> => {
  try {
    const mailOptions = {
      from: `${config.email.from.name} <${config.email.from.email}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };

    await transporter.sendMail(mailOptions);
    logger.info(`Email sent to ${options.to}`);
  } catch (error) {
    logger.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

// Welcome email for new users
export const sendWelcomeEmail = async (email: string, name: string): Promise<void> => {
  await sendEmail({
    to: email,
    subject: 'Welcome to NETRASYS!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #8B00FF, #00FFFF); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #8B00FF; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to NETRASYS!</h1>
            </div>
            <div class="content">
              <h2>Hello ${name}!</h2>
              <p>Thank you for joining NETRASYS - where we shape the future with intelligent systems.</p>
              <p>You now have access to:</p>
              <ul>
                <li>Cutting-edge AI & Machine Learning solutions</li>
                <li>Advanced automation and optimization tools</li>
                <li>Expert consultation and support</li>
                <li>Latest industry insights and updates</li>
              </ul>
              <p>If you have any questions, feel free to reach out to our team.</p>
              <p>Best regards,<br>The NETRASYS Team</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} NETRASYS. All rights reserved.</p>
              <p>Shaping the future with intelligent systems</p>
            </div>
          </div>
        </body>
      </html>
    `,
  });
};
