import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const recipientEmail = process.env.RECIPIENT_EMAIL || "kushansrimal31@gmail.com";

type RegistrationPayload = {
  fullName: string;
  email: string;
  phone: string;
  course: string;
  experience: string;
  message: string;
};

function isValidPayload(payload: unknown): payload is RegistrationPayload {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const data = payload as Record<string, unknown>;

  return ["fullName", "email", "phone", "course", "experience", "message"].every((field) => {
    const value = data[field];
    return typeof value === "string";
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildTextEmail(data: RegistrationPayload) {
  return [
    "New registration received from Hayabusa website",
    "",
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Course: ${data.course}`,
    `Experience: ${data.experience}`,
    `Message: ${data.message || "N/A"}`,
  ].join("\n");
}

function buildHtmlEmail(data: RegistrationPayload) {
  return `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
      <h2 style="margin-bottom: 16px; color: #0d1d50;">New Registration Received</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb; width: 180px;">Full Name</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Email</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Phone</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.phone)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Course</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.course)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb;">Experience</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(data.experience)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; font-weight: 700; border: 1px solid #e5e7eb; vertical-align: top;">Message</td>
          <td style="padding: 10px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(data.message || "N/A")}</td>
        </tr>
      </table>
    </div>
  `;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!isValidPayload(body)) {
    return NextResponse.json({ message: "Invalid registration data." }, { status: 400 });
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
      subject: `New registration: ${body.fullName}`,
      text: buildTextEmail(body),
      html: buildHtmlEmail(body),
    });
    return NextResponse.json({ message: "Registration email sent successfully." });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { message: "Failed to send registration email. Please try again later." },
      { status: 500 }
    );
  }
}