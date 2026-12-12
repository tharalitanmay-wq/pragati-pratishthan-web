import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use governing access to Pragati Pratishthan's website and content.",
};

export default function TermsConditionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Transparency"
        title="Terms & Conditions"
        description="Terms governing the use of Pragati Pratishthan's website and informational resources."
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm sm:text-base text-muted leading-relaxed">
          <Reveal>
            <p>
              The content of the pages of this website is provided by{" "}
              <strong className="text-ink">{SITE_INFO.name}</strong> for general
              information and awareness regarding our social welfare initiatives,
              and is subject to change without notice.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              While we strive to keep program details and impact updates accurate
              and timely, neither we nor any third parties provide any warranty
              as to the completeness or suitability of materials on this site for
              any particular purpose.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              This website contains material owned by or licensed to Pragati
              Pratishthan, including layout, photography, branding, and graphics.
              Unauthorized reproduction is prohibited. All third-party partner
              marks displayed are acknowledged as the property of their respective
              organizations.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Links to external resources or partner platforms are provided for
              convenience and do not imply endorsement of third-party content. Any
              dispute arising from the use of this website is subject to the laws
              of India.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
