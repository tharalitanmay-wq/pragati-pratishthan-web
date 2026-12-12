import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Contribution and donation refund policy for Pragati Pratishthan.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Transparency"
        title="Refund Policy"
        description="Guidelines regarding voluntary donations and contributions made to Pragati Pratishthan."
        breadcrumbLabel="Refund Policy"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm sm:text-base text-muted leading-relaxed">
          <Reveal>
            <p>
              Contributions made to{" "}
              <strong className="text-ink">{SITE_INFO.name}</strong> are voluntary
              donations toward our charitable, educational, and rural
              development initiatives—and are not for the purchase of commercial
              goods or services.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              Once a contribution is cleared through UPI or a payment gateway, it
              is allocated directly toward the NGO project or student sponsorship
              you chose to support and therefore cannot be refunded or cancelled.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              If you believe an erroneous duplicate transaction occurred or need
              assistance with a donation receipt, please contact us promptly at{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-espresso font-semibold hover:underline"
              >
                {SITE_INFO.email}
              </a>{" "}
              or{" "}
              <a
                href={SITE_INFO.phoneHref}
                className="text-espresso font-semibold hover:underline"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
