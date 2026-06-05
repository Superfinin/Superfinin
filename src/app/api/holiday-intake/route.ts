import { NextRequest, NextResponse } from "next/server";
import { HOLIDAY_PACK } from "@/lib/holiday-pack";

export interface IntakePayload {
  businessName: string;
  contactName: string;
  contactEmail: string;
  phone: string;
  businessType: string;
  cityState: string;
  instagramHandle: string;
  facebookPage: string;
  brandColors: string;
  brandFonts: string;
  businessBio: string;
  tonePreference: string;
  brandingFilesLink: string;
  additionalNotes: string;
}

export async function POST(req: NextRequest) {
  let payload: IntakePayload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const required: (keyof IntakePayload)[] = [
    "businessName",
    "contactName",
    "contactEmail",
    "businessType",
    "cityState",
    "brandColors",
    "businessBio",
    "tonePreference",
  ];

  for (const field of required) {
    if (!payload[field]?.trim()) {
      return NextResponse.json({ error: `${field} is required` }, { status: 400 });
    }
  }

  await sendOwnerNotification(payload);
  await sendClientConfirmation(payload.contactEmail, payload.contactName, payload.businessName);

  return NextResponse.json({ success: true });
}

async function sendOwnerNotification(p: IntakePayload) {
  const subject = `New Holiday Pack Client: ${p.businessName}`;
  const html = buildOwnerEmail(p);

  if (process.env.NODE_ENV === "development") {
    console.log("📋 INTAKE FORM SUBMISSION:");
    console.log(`  Business: ${p.businessName}`);
    console.log(`  Contact: ${p.contactName} <${p.contactEmail}>`);
    console.log(`  Type: ${p.businessType}`);
    console.log(`  Location: ${p.cityState}`);
    console.log(`  Colors: ${p.brandColors}`);
    console.log(`  Tone: ${p.tonePreference}`);
    console.log(`  Branding files: ${p.brandingFilesLink}`);
    return;
  }

  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT ?? "587"),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Holiday Pack System" <${process.env.SMTP_FROM ?? HOLIDAY_PACK.ownerEmail}>`,
      to: HOLIDAY_PACK.ownerEmail,
      subject,
      html,
    });
  }
}

async function sendClientConfirmation(email: string, name: string, businessName: string) {
  const subject = "We received your info — your Holiday Pack is on the way!";
  const html = buildClientEmail(name, businessName);

  if (process.env.NODE_ENV === "development") {
    console.log(`📧 CLIENT CONFIRMATION → ${email}`);
    return;
  }

  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT ?? "587"),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Holiday Content Pack" <${process.env.SMTP_FROM ?? HOLIDAY_PACK.ownerEmail}>`,
      to: email,
      subject,
      html,
    });
  }
}

function buildOwnerEmail(p: IntakePayload): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px 16px; color: #111827;">
        <h1 style="font-size: 22px; font-weight: 700; margin-bottom: 4px;">New Holiday Pack Client</h1>
        <p style="color: #6b7280; margin-bottom: 32px;">Submitted via ${baseUrl}/holiday-pack/onboarding</p>

        <table style="width: 100%; border-collapse: collapse;">
          ${row("Business Name", p.businessName)}
          ${row("Contact Name", p.contactName)}
          ${row("Contact Email", `<a href="mailto:${p.contactEmail}">${p.contactEmail}</a>`)}
          ${row("Phone", p.phone || "—")}
          ${row("Business Type", p.businessType)}
          ${row("City / State", p.cityState)}
          ${row("Instagram", p.instagramHandle || "—")}
          ${row("Facebook", p.facebookPage || "—")}
          ${row("Brand Colors", p.brandColors)}
          ${row("Brand Fonts", p.brandFonts || "—")}
          ${row("Tone Preference", p.tonePreference)}
          ${row("Branding Files Link", p.brandingFilesLink ? `<a href="${p.brandingFilesLink}">${p.brandingFilesLink}</a>` : "—")}
        </table>

        <div style="margin-top: 24px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px;">
          <strong>Business Bio:</strong>
          <p style="margin: 8px 0 0; color: #374151;">${p.businessBio}</p>
        </div>

        ${p.additionalNotes ? `
        <div style="margin-top: 16px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 16px;">
          <strong>Additional Notes:</strong>
          <p style="margin: 8px 0 0; color: #374151;">${p.additionalNotes}</p>
        </div>` : ""}

        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />
        <p style="font-size: 13px; color: #9ca3af;">Delivery target: ${HOLIDAY_PACK.deliveryDays} business days from today.</p>
      </body>
    </html>
  `;
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding: 10px 12px; background: #f9fafb; font-weight: 600; font-size: 13px; width: 200px; border: 1px solid #e5e7eb;">${label}</td>
      <td style="padding: 10px 12px; font-size: 14px; border: 1px solid #e5e7eb;">${value}</td>
    </tr>
  `;
}

function buildClientEmail(name: string, businessName: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 16px; color: #111827;">
        <h1 style="font-size: 22px; font-weight: 700; margin-bottom: 8px;">We got your info!</h1>
        <p style="color: #374151; margin-bottom: 24px;">
          Hi ${name}, thank you for completing your onboarding form. We're excited to build your Holiday Content Pack for <strong>${businessName}</strong>.
        </p>

        <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px;">
          <strong style="color: #92400e;">What happens next:</strong>
          <ul style="margin: 8px 0 0; padding-left: 20px; color: #374151; line-height: 1.8;">
            <li>We'll review your branding details</li>
            <li>Your 40 custom holiday graphics will be designed within <strong>7 business days</strong></li>
            <li>We'll deliver everything to this email address — organized by holiday date and ready to post</li>
          </ul>
        </div>

        <p style="color: #374151;">
          If you have questions in the meantime, just reply to this email. We'll get back to you within one business day.
        </p>

        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />
        <p style="font-size: 12px; color: #9ca3af;">Holiday Content Pack · One revision included with your order.</p>
      </body>
    </html>
  `;
}
