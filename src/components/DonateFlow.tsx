"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Phone,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { DONATION_TIERS } from "@/data/programs";
import { SITE_INFO } from "@/data/site";

export function DonateFlow() {
  const [selectedTierId, setSelectedTierId] = useState<string>("dattak-palak");
  const [amount, setAmount] = useState<string>("10000");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pan, setPan] = useState("");

  const [step, setStep] = useState<1 | 2>(1);
  const [referenceId, setReferenceId] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);

  const activeTier = DONATION_TIERS.find((t) => t.id === selectedTierId);
  const categoryLabel = activeTier
    ? activeTier.category
    : "Custom Contribution — Hearing Impaired School & Tribal Welfare";

  const handleSelectTier = (tierId: string, suggestedAmount: number) => {
    setSelectedTierId(tierId);
    setAmount(String(suggestedAmount));
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    } catch {
      setCopiedUpi(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          amount: Number(amount),
          address,
          pan,
          category: categoryLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please verify your details and try again.");
      } else {
        setReferenceId(data.referenceId || "");
        setStep(2);
      }
    } catch {
      setError("Network error while submitting details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const numericAmount = Number(amount) || 0;
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(
    SITE_INFO.upiId
  )}&pn=${encodeURIComponent(SITE_INFO.name)}&am=${encodeURIComponent(
    String(numericAmount > 0 ? numericAmount : "")
  )}&cu=INR&tn=${encodeURIComponent(referenceId || "Donation")}`;

  return (
    <div className="space-y-10">
      {/* Sponsorship Opportunities Schedule */}
      <div className="bg-white border border-line rounded-xs p-5 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#8f6203]">
            Support Opportunities
          </p>
          <h2 className="mt-1 font-serif-display font-bold text-2xl sm:text-3xl text-ink">
            Choose a Sponsorship Category
          </h2>
          <p className="mt-2 text-sm text-muted">
            Select a category below to pre-fill your contribution amount, or
            contribute a custom amount.
          </p>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {DONATION_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleSelectTier(tier.id, tier.suggestedAmount)}
                className={`w-full text-left py-4 px-3 sm:px-4 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-3 ${
                  isSelected
                    ? "border-l-espresso bg-peach/15"
                    : "border-l-transparent hover:bg-warm/50"
                }`}
              >
                <div className="max-w-xl">
                  <span className="font-bold text-base text-ink block">
                    {tier.category}
                  </span>
                  <span className="text-sm text-muted mt-0.5 block">
                    {tier.impact}
                  </span>
                </div>
                <span
                  className={`shrink-0 font-serif-display font-bold text-base tabular-nums ${
                    isSelected ? "text-espresso" : "text-ink"
                  }`}
                >
                  {tier.amountLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedTierId("custom");
              setAmount("");
            }}
            className={`text-sm font-semibold px-4 py-2 rounded-md border transition-colors cursor-pointer ${
              selectedTierId === "custom"
                ? "border-espresso bg-espresso text-white"
                : "border-line text-ink hover:bg-warm"
            }`}
          >
            Or Contribute a Custom Amount
          </button>
          <p className="text-xs text-muted">
            &ldquo;सर्वे भवन्तु सुखिनः, सर्वे सन्तु निरामयाः।&rdquo; &mdash;
            May all be happy; may all be free from illness.
          </p>
        </div>
      </div>

      {/* 2-Step Donor Form + UPI Payment */}
      <div className="bg-white border border-line rounded-xs p-5 sm:p-8">
        {/* Stepper Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 pb-5 mb-6 border-b border-line">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-sm text-xs font-bold flex items-center justify-center shrink-0 ${
                step === 1
                  ? "bg-espresso text-white"
                  : "bg-warm text-espresso border border-line"
              }`}
            >
              {step === 2 ? <Check className="w-3.5 h-3.5" /> : "1"}
            </span>
            <span
              className={`text-sm font-bold ${
                step === 1 ? "text-ink" : "text-muted"
              }`}
            >
              Donor Details
            </span>
          </div>
          <div className="hidden sm:block h-px flex-1 bg-line" />
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-sm text-xs font-bold flex items-center justify-center shrink-0 ${
                step === 2
                  ? "bg-espresso text-white"
                  : "bg-warm text-muted border border-line"
              }`}
            >
              2
            </span>
            <span
              className={`text-sm font-bold ${
                step === 2 ? "text-ink" : "text-muted"
              }`}
            >
              Complete Contribution (UPI / Bank)
            </span>
          </div>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-md bg-warm border border-clay-dark text-ink px-4 py-3 text-sm font-medium"
              >
                {error}
              </div>
            )}

            <div className="border-l-2 border-espresso bg-warm/60 px-4 py-2.5 text-sm">
              <span className="font-semibold text-muted">Selected Cause: </span>
              <span className="font-bold text-ink">{categoryLabel}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="donor-name"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Full Name <span className="text-clay-dark">*</span>
                </label>
                <input
                  id="donor-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="donor-email"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Email Address <span className="text-clay-dark">*</span>
                </label>
                <input
                  id="donor-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="donor-phone"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Mobile Number <span className="text-clay-dark">*</span>
                </label>
                <input
                  id="donor-phone"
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
                  htmlFor="donor-amount"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Contribution Amount (INR){" "}
                  <span className="text-clay-dark">*</span>
                </label>
                <input
                  id="donor-amount"
                  type="number"
                  min={100}
                  step={1}
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="10000"
                  className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink tabular-nums focus:border-espresso focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="donor-address"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Address <span className="text-clay-dark">*</span>
                </label>
                <input
                  id="donor-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="City, State, PIN Code"
                  className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="donor-pan"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  PAN Number (Optional)
                </label>
                <input
                  id="donor-pan"
                  type="text"
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink uppercase focus:border-espresso focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-muted inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 text-espresso shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Donor details are kept confidential for donation receipt &amp;
                  compliance records.
                </span>
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 bg-espresso hover:bg-espresso-dark disabled:opacity-60 text-white font-semibold text-sm sm:text-base px-7 py-3 rounded transition-colors cursor-pointer"
              >
                {submitting ? "Proceeding..." : "Proceed to Payment"}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="rounded-md bg-peach/15 border border-clay-dark px-4 py-4 sm:p-5 flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-espresso shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-bold text-ink">
                  Thank you, {name}! Your contribution details have been noted.
                </p>
                <p className="text-muted mt-1">
                  Reference ID:{" "}
                  <span className="font-mono font-bold text-ink">
                    {referenceId}
                  </span>{" "}
                  &bull; Amount:{" "}
                  <span className="font-bold text-espresso tabular-nums">
                    ₹{numericAmount.toLocaleString("en-IN")}
                  </span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="rounded-md border border-line bg-white p-3 w-full max-w-[250px]">
                  <Image
                    src="/images/donate/upi-qr.jpg"
                    alt="Pragati Pratishthan Official UPI QR Code"
                    width={240}
                    height={240}
                    className="w-full h-auto"
                  />
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <QrCode className="w-3.5 h-3.5 text-espresso" />
                  Scan with any UPI app (GPay, PhonePe, Paytm, BHIM)
                </span>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <h3 className="font-serif-display font-bold text-xl text-ink">
                    Pay via UPI or Bank Transfer
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    Scan the official QR code or transfer directly using the UPI
                    ID below. Once completed, please call or message us for your
                    official receipt.
                  </p>
                </div>

                <div className="rounded-md bg-warm border border-line p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Official UPI ID
                    </span>
                    <span className="font-mono font-bold text-base text-ink">
                      {SITE_INFO.upiId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-10 gap-1.5 px-4 py-2 rounded bg-white border border-line text-xs font-bold text-ink hover:bg-espresso hover:text-white hover:border-espresso transition-colors cursor-pointer"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy UPI ID</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={upiDeepLink}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-5 py-2.5 rounded transition-colors"
                  >
                    Open UPI App on Mobile
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 gap-2 border border-line bg-canvas hover:bg-warm text-espresso font-semibold text-sm px-5 py-2.5 rounded transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Bank Details &amp; Receipt: {SITE_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink pt-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit donor details or amount</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
