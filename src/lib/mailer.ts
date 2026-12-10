interface EmailDispatchParams {
  subject: string;
  replyTo?: string;
  textBody: string;
}

export async function dispatchNotificationEmail({
  subject,
  replyTo,
  textBody,
}: EmailDispatchParams): Promise<{ delivered: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const receiver =
    process.env.CONTACT_RECEIVER_EMAIL || "pragatipratishthan7@gmail.com";
  const from =
    process.env.RESEND_FROM_EMAIL || "Pragati Pratishthan Website <onboarding@resend.dev>";

  if (!apiKey) {
    return { delivered: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [receiver],
      reply_to: replyTo,
      subject,
      text: textBody,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Email provider error (${res.status}): ${errText}`);
  }

  return { delivered: true };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
