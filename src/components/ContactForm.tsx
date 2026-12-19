"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to send your message. Please try again.");
      } else {
        setSuccessMsg(data.message);
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-md bg-warm border border-clay-dark text-ink px-4 py-3 text-sm font-medium"
        >
          {error}
        </div>
      )}
      {successMsg && (
        <div
          role="status"
          className="rounded-md bg-peach/15 border border-clay-dark text-ink px-4 py-3 text-sm font-medium flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-5 h-5 text-espresso shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Your Name <span className="text-clay-dark">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Email Address <span className="text-clay-dark">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Phone Number <span className="text-clay-dark">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Donation receipt / School visit"
            className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          Write Your Message <span className="text-clay-dark">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we assist you?"
          className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 gap-2 bg-espresso hover:bg-espresso-dark disabled:opacity-60 text-white font-semibold text-sm sm:text-base px-7 py-3 rounded transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{submitting ? "Sending..." : "Submit Message"}</span>
      </button>
    </form>
  );
}
