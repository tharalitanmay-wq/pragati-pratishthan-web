import { NextResponse } from "next/server";
import { dispatchNotificationEmail, isValidEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const amount = Number(body.amount);
    const address = String(body.address ?? "").trim();
    const pan = String(body.pan ?? "").trim();
    const category = String(body.category ?? "General Contribution").trim();

    if (!name || !email || !phone || !address || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter valid donor details and a positive donation amount.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `PP-${Date.now().toString(36).toUpperCase()}`;

    const { delivered } = await dispatchNotificationEmail({
      subject: `[Donation Pledge ${referenceId}] ₹${amount.toLocaleString("en-IN")} — ${name}`,
      replyTo: email,
      textBody: [
        `Reference ID: ${referenceId}`,
        `Category: ${category}`,
        `Amount (INR): ₹${amount.toLocaleString("en-IN")}`,
        `Donor Name: ${name}`,
        `Email: ${email}`,
        `Mobile: ${phone}`,
        `Address: ${address}`,
        pan ? `PAN: ${pan}` : "PAN: Not provided",
      ].join("\n"),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveredViaEmail: delivered,
    });
  } catch (error) {
    console.error("Donate pledge error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to record donor details right now." },
      { status: 500 }
    );
  }
}
