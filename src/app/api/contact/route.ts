import { NextResponse } from "next/server";
import { dispatchNotificationEmail, isValidEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const subject = String(body.subject ?? "Website Inquiry").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const { delivered } = await dispatchNotificationEmail({
      subject: `[Contact] ${subject} — ${name}`,
      replyTo: email,
      textBody: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({
      ok: true,
      deliveredViaEmail: delivered,
      message: delivered
        ? "Thank you for writing to Pragati Pratishthan. Our team has received your message and will respond shortly."
        : "Your inquiry has been recorded. For immediate assistance, please call +91 95615 97250 or email pragatipratishthan7@gmail.com.",
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
