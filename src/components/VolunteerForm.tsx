"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Building2, CheckCircle2, Users } from "lucide-react";

export function VolunteerForm() {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");
  const defaultTrack: "volunteer" | "csr" =
    trackParam === "csr" ? "csr" : "volunteer";
  const [trackState, setTrackState] = useState<{
    query: string | null;
    value: "volunteer" | "csr";
  }>({ query: trackParam, value: defaultTrack });

  const track =
    trackState.query === trackParam ? trackState.value : defaultTrack;

  const setTrack = (value: "volunteer" | "csr") => {
    setTrackState({ query: trackParam, value });
  };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [address, setAddress] = useState("");
  const [occupation, setOccupation] = useState("");
  const [organization, setOrganization] = useState("");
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
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          name,
          email,
          phone,
          dateOfBirth,
          address,
          occupation,
          organization,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit registration.");
      } else {
        setSuccessMsg(data.message);
        setName("");
        setEmail("");
        setPhone("");
        setDateOfBirth("");
        setAddress("");
        setOccupation("");
        setOrganization("");
        setMessage("");
      }
    } catch {
      setError("Network error while submitting form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Clean Underline Tabs */}
      <div
        className="flex flex-wrap gap-6 border-b border-line"
        role="tablist"
        aria-label="Choose involvement type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={track === "volunteer"}
          onClick={() => setTrack("volunteer")}
          className={`inline-flex items-center gap-2 pb-3 -mb-px text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            track === "volunteer"
              ? "border-espresso text-espresso"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Volunteer Registration</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === "csr"}
          onClick={() => setTrack("csr")}
          className={`inline-flex items-center gap-2 pb-3 -mb-px text-sm font-bold border-b-2 transition-colors cursor-pointer ${
            track === "csr"
              ? "border-espresso text-espresso"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>CSR / Institutional Partner</span>
        </button>
      </div>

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
              htmlFor="vol-name"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Your Name <span className="text-clay-dark">*</span>
            </label>
            <input
              id="vol-name"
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
              htmlFor="vol-email"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Email Address <span className="text-clay-dark">*</span>
            </label>
            <input
              id="vol-email"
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
              htmlFor="vol-phone"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Phone Number <span className="text-clay-dark">*</span>
            </label>
            <input
              id="vol-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
            />
          </div>

          {track === "volunteer" ? (
            <div>
              <label
                htmlFor="vol-dob"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Date of Birth <span className="text-clay-dark">*</span>
              </label>
              <input
                id="vol-dob"
                type="date"
                required
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="vol-org"
                className="block text-sm font-semibold text-ink mb-1.5"
              >
                Organization / Foundation{" "}
                <span className="text-clay-dark">*</span>
              </label>
              <input
                id="vol-org"
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company or Institution name"
                className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="vol-address"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              Address / City <span className="text-clay-dark">*</span>
            </label>
            <input
              id="vol-address"
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="City, State"
              className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="vol-occ"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {track === "volunteer" ? "Occupation" : "Focus Area of Interest"}{" "}
              <span className="text-clay-dark">*</span>
            </label>
            <input
              id="vol-occ"
              type="text"
              required
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder={
                track === "volunteer"
                  ? "Student, Educator, Engineer, etc."
                  : "Education, Water, Solar, Skill Training"
              }
              className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 min-h-11 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="vol-message"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Write a Message
          </label>
          <textarea
            id="vol-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              track === "volunteer"
                ? "Share how you'd like to contribute (teaching, workshops, field support, etc.)"
                : "Share your CSR/partnership goals and timeline"
            }
            className="w-full rounded border border-line bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink focus:border-espresso focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 bg-espresso hover:bg-espresso-dark disabled:opacity-60 text-white font-semibold text-sm sm:text-base px-7 py-3 rounded transition-colors cursor-pointer"
        >
          {submitting
            ? "Submitting..."
            : track === "csr"
            ? "Submit Partnership Inquiry"
            : "Register Now"}
        </button>
      </form>
    </div>
  );
}
