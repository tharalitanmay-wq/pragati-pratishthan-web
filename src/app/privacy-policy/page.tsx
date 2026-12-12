import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pragati Pratishthan collects, protects, and uses donor and visitor information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Transparency"
        title="Privacy Policy"
        description="How Pragati Pratishthan safeguards the confidentiality of donor and visitor information."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-muted leading-relaxed">
          <Reveal>
            <p>
              The domain <strong className="text-ink">www.pragatipratishthan.org</strong>{" "}
              is owned by <strong className="text-ink">{SITE_INFO.name}</strong>.
              Your use of this website constitutes consent to the terms contained
              in this Privacy Policy.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div>
              <h2 className="font-serif-display font-bold text-xl text-ink mb-2">
                Our Commitment to Confidentiality
              </h2>
              <p>
                We at Pragati Pratishthan acknowledge and accept that the personal
                details you share with us must be kept in strict confidentiality
                and used only to support our donor relationship, issue donation
                receipts, and keep you updated about our community activities.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <h2 className="font-serif-display font-bold text-xl text-ink mb-2">
                Information We Collect
              </h2>
              <p>
                When you donate or submit a form through our website, we may
                collect personal information such as your name, address, PAN (when
                applicable for receipts), phone number, and email address. If you
                would like to be removed from our mailing updates, please email{" "}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-espresso font-semibold hover:underline"
                >
                  {SITE_INFO.email}
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h2 className="font-serif-display font-bold text-xl text-ink mb-2">
                Payments &amp; Security
              </h2>
              <p>
                We do not store payment card data on our servers. Digital
                contributions are processed via UPI or authorized payment gateways
                following Payment Card Industry Data Security Standards (PCI-DSS),
                and transaction details are used strictly to complete your
                contribution and issue official receipts.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <h2 className="font-serif-display font-bold text-xl text-ink mb-2">
                Policy Updates
              </h2>
              <p>
                We reserve the right to update this Privacy Policy as needed.
                Changes take effect upon posting on this page.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
