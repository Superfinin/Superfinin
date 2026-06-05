import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { createDownloadJWT, getExpiryDate } from "@/lib/download-token";
import { getProductById } from "@/lib/products";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing stripe signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const productId = session.metadata?.productId;
    const customerEmail = session.customer_email ?? session.customer_details?.email;

    if (!productId || !customerEmail) {
      console.error("Missing productId or customerEmail in webhook", session.id);
      return NextResponse.json({ received: true });
    }

    // Holiday pack is a service order — no download token needed
    if (productId === "holiday-pack") {
      await prisma.order.create({
        data: {
          stripeSessionId: session.id,
          customerEmail,
          productId,
          productName: "Done-For-You Holiday Content Pack",
          amountPaid: session.amount_total ?? 39900,
          status: "paid",
        },
      });

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
      const onboardingUrl = `${baseUrl}/holiday-pack/onboarding`;
      await sendHolidayPackConfirmation({ to: customerEmail, onboardingUrl });
      return NextResponse.json({ received: true });
    }

    const product = getProductById(productId);
    if (!product) {
      console.error("Unknown productId in webhook:", productId);
      return NextResponse.json({ received: true });
    }

    // Create the Order
    const order = await prisma.order.create({
      data: {
        stripeSessionId: session.id,
        customerEmail,
        productId,
        productName: product.name,
        amountPaid: session.amount_total ?? product.price,
        status: "paid",
      },
    });

    // Create the timed download token (48 hrs)
    const expiresAt = getExpiryDate();
    const downloadToken = await prisma.downloadToken.create({
      data: {
        token: crypto.randomUUID(),
        orderId: order.id,
        productId,
        expiresAt,
      },
    });

    const jwt = createDownloadJWT({
      orderId: order.id,
      productId,
      tokenId: downloadToken.id,
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
    const downloadUrl = `${baseUrl}/download?token=${jwt}`;

    // Send email with download link
    await sendDownloadEmail({
      to: customerEmail,
      productName: product.name,
      downloadUrl,
      expiresAt,
    });
  }

  return NextResponse.json({ received: true });
}

async function sendHolidayPackConfirmation({
  to,
  onboardingUrl,
}: {
  to: string;
  onboardingUrl: string;
}) {
  if (process.env.NODE_ENV === "development") {
    console.log("📧 HOLIDAY PACK PURCHASE CONFIRMATION:");
    console.log(`  To: ${to}`);
    console.log(`  Onboarding URL: ${onboardingUrl}`);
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
      from: `"Holiday Content Pack" <${process.env.SMTP_FROM ?? "hello@example.com"}>`,
      to,
      subject: "Payment received — one quick step to get started",
      html: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 16px; color: #111827;">
            <h1 style="font-size: 22px; font-weight: 700; margin-bottom: 8px;">Payment confirmed!</h1>
            <p style="color: #374151; margin-bottom: 24px;">
              Thanks for purchasing the Done-For-You Holiday Content Pack. To get started, please complete your short onboarding form — it takes about 5 minutes and tells us everything we need to build your branded content.
            </p>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${onboardingUrl}" style="background: #f59e0b; color: #111827; font-weight: 700; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-size: 16px; display: inline-block;">
                Complete Onboarding Form →
              </a>
            </div>
            <p style="color: #6b7280; font-size: 14px;">
              Your 40 custom holiday posts will be delivered within 7 business days of completing this form.
            </p>
            <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />
            <p style="font-size: 12px; color: #9ca3af;">Questions? Reply to this email and we'll get back to you within one business day.</p>
          </body>
        </html>
      `,
    });
  }
}

async function sendDownloadEmail({
  to,
  productName,
  downloadUrl,
  expiresAt,
}: {
  to: string;
  productName: string;
  downloadUrl: string;
  expiresAt: Date;
}) {
  // In production, swap this for SendGrid, Resend, or Nodemailer + SMTP
  // For now, log to console in development
  if (process.env.NODE_ENV === "development") {
    console.log("📧 DOWNLOAD EMAIL:");
    console.log(`  To: ${to}`);
    console.log(`  Product: ${productName}`);
    console.log(`  Download URL: ${downloadUrl}`);
    console.log(`  Expires: ${expiresAt.toISOString()}`);
    return;
  }

  // Production: use nodemailer or an email API
  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT ?? "587"),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Shower Prints Co." <${process.env.SMTP_FROM ?? "hello@showerprintsc.co"}>`,
      to,
      subject: `Your download is ready: ${productName}`,
      html: buildEmailHtml({ productName, downloadUrl, expiresAt }),
    });
  }
}

function buildEmailHtml({
  productName,
  downloadUrl,
  expiresAt,
}: {
  productName: string;
  downloadUrl: string;
  expiresAt: Date;
}): string {
  const expiryStr = expiresAt.toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 16px; color: #1c1917;">
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="font-size: 32px; margin-bottom: 8px;">🌿</div>
          <h1 style="font-size: 22px; font-weight: 700; margin: 0; color: #1c1917;">Shower Prints Co.</h1>
        </div>
        <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">Your download is ready!</h2>
        <p style="color: #57534e; margin-bottom: 24px;">
          Thank you for your purchase of <strong>${productName}</strong>.
          Click the button below to download your printable PDF.
        </p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${downloadUrl}" style="background: #059669; color: white; font-weight: 700; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-size: 16px; display: inline-block;">
            Download ${productName} →
          </a>
        </div>
        <div style="background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 12px 16px; margin-bottom: 24px;">
          <strong>⏱ Link expires:</strong> ${expiryStr}<br/>
          <span style="font-size: 13px; color: #78350f;">Please download your file before this time. Links cannot be re-sent.</span>
        </div>
        <hr style="border: none; border-top: 1px solid #e7e5e4; margin: 24px 0;" />
        <p style="font-size: 12px; color: #a8a29e; text-align: center;">
          Questions? Email us at hello@showerprintsc.co<br/>
          All sales on digital goods are final.
        </p>
      </body>
    </html>
  `;
}
