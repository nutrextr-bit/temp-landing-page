import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';
import nodemailer from 'nodemailer';

const prisma = new PrismaClient();
const transporter = nodemailer.createTransport({
  host: 'smtp.zoho.eu',   // Zoho SMTP host
  port: 465,                // SSL port (use 587 for TLS)
  secure: true,             // true for 465, false for 587
  auth: {
    user: process.env.ZOHO_EMAIL, // Your Zoho email
    pass: process.env.ZOHO_PASS,  // App password or Zoho email password
  },
});


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });
    }

    const newWaitlistEntry = await prisma.waitlist.create({
      data: { name, email, phone },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Nutrextr Waitlist!',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2>Welcome to Nutrextr, ${name}!</h2>
          <p>Thank you for joining our waitlist. We're excited to have you on board as we work to make iron supplementation simple, delicious, and effective.</p>
          <p>Stay tuned for updates and exclusive early access to our product launch!</p>
          <p>Best regards,</p>
          <p>The Nutrextr Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(newWaitlistEntry, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An error occurred while processing your request.' }, { status: 500 });
  }
}

// Install @types/nodemailer to resolve type declaration issues