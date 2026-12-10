import { NextResponse } from "next/server";
import { dispatchNotificationEmail, isValidEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const track = String(body.track ?? "volunteer").trim();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const dateOfBirth = String(body.dateOfBirth ?? "").trim();
    const address = String(body.address ?? "").trim();
    const occupation = String(body.occupation ?? "").trim();
    const organization = String(body.organization ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !phone || !address) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required fields." },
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
      subject:
        track === "csr"
          ? `[CSR / Partnership Inquiry] ${organization || name}`
          : `[Volunteer Registration] ${name}`,
      replyTo: email,
      textBody: [
        `Type: ${track === "csr" ? "CSR / Institutional Partner" : "Volunteer"}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        organization ? `Organization: ${organization}` : "",
        dateOfBirth ? `Date of Birth: ${dateOfBirth}` : "",
        `Address: ${address}`,
        occupation ? `Occupation / Focus: ${occupation}` : "",
        message ? `\nMessage:\n${message}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return NextResponse.json({
      ok: true,
      deliveredViaEmail: delivered,
      message: delivered
        ? "Thank you for stepping forward with Pragati Pratishthan. We have received your registration and will connect soon."
        : "Thank you for registering your interest. Our coordinator can also be reached directly at +91 95615 97250 or pragatipratishthan7@gmail.com.",
    });
  } catch (error) {
    console.error("Volunteer submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to submit registration right now." },
      { status: 500 }
    );
  }
}
