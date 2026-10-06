import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const recipientEmail = process.env.RECIPIENT_EMAIL || "kushansrimal31@gmail.com";

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

function isValidPayload(payload: unknown): payload is ContactPayload {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const data = payload as Record<string, unknown>;

  return (
    typeof data.name === "string" &&
    typeof data.email === "string" &&
    typeof data.subject === "string" &&
    typeof data.message === "string" &&
    (data.phone === undefined || typeof data.phone === "string")
  );
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildTextEmail(data: ContactPayload) {
  return [
    "New contact message from Hayabusa website",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "N/A"}`,
    `Subject: ${data.subject}`,
    `Message: ${data.message}`,
  ].join("\n");
}

function buildHtmlEmail(data: ContactPayload) {
  return `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
      <h2 style="margin-bottom: 16px; color: #0d1d50;">New Contact Message</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb; width: 150px;">Name</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Email</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Phone</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.phone || "N/A")}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Subject</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.subject)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb; vertical-align: top;">Message</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(data.message)}</td>
        </tr>
      </table>
    </div>
  `;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json({ message: "Invalid contact data." }, { status: 400 });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS?.replace(/^"|"$/g, "").replace(/^'|'$/g, "");
  const smtpFrom = process.env.SMTP_FROM || smtpUser;

  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !smtpFrom) {
    return NextResponse.json(
      { message: "Email service is not configured on the server." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  try {
    await transporter.sendMail({
      from: smtpFrom,
      to: recipientEmail,
      replyTo: body.email,
      subject: `Contact Form: ${body.subject}`,
      text: buildTextEmail(body),
      html: buildHtmlEmail(body),
    });
    return NextResponse.json({ message: "Contact email sent successfully." });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { message: "Failed to send contact email. Please try again later." },
      { status: 500 }
    );
  }
}
