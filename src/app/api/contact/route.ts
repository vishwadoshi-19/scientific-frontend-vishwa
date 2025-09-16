import { NextResponse } from "next/server";

// Use Google Sheets + Resend (both free tiers)
// import { google } from "googleapis";
import { Resend } from "resend";

// ---- Google Sheets Setup ----
// const auth = new google.auth.GoogleAuth({
//   credentials: {
//     client_email: process.env.GOOGLE_CLIENT_EMAIL,
//     private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
//   },
//   scopes: ["https://www.googleapis.com/auth/spreadsheets"],
// });

// const sheets = google.sheets({ version: "v4", auth });
// const SHEET_ID = process.env.GOOGLE_SHEET_ID!;

// ---- Resend Setup (free email provider) ----
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    // 1. Append data to Google Sheet
    // await sheets.spreadsheets.values.append({
    //   spreadsheetId: SHEET_ID,
    //   range: "Sheet1!A:D",
    //   valueInputOption: "USER_ENTERED",
    //   requestBody: {
    //     values: [[name, email, subject, message, new Date().toISOString()]],
    //   },
    // });

    // 2. Send yourself an email
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "vishwadoshi19@gmail.com",
      subject: `New contact form message: ${subject || "No Subject"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || 'No subject provided'}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="color: #374151; margin-top: 0;">Message</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #eff6ff; border-radius: 8px;">
            <p style="margin: 0; color: #1e40af; font-size: 14px;">
              This message was sent from your website contact form. You can reply directly to this email.
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
