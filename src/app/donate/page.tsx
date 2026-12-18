import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { DonateFlow } from "@/components/DonateFlow";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Pragati Pratishthan's 72 hearing-impaired tribal students in Jawhar through uniform sponsorship, student adoption (दत्तक पालक), speech therapy, or general contributions.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Donate to Support Us"
        title="Help Give Special Kids Better Opportunities"
        description="Join us in providing quality residential education, speech therapy, and extracurricular growth for the 72 hearing-impaired tribal students learning at Pragati Pratishthan this academic year."
        breadcrumbLabel="Donate"
        image="/images/programs/hero-school.jpg"
        imageAlt="Students at Pragati Pratishthan Hearing Impaired School"
      />

      <section className="py-14 sm:py-20 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Campaign Story & Student Photo */}
          <Reveal className="lg:col-span-4 space-y-6">
            <figure className="bg-white border border-line rounded-xs overflow-hidden">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/programs/student-portrait.jpg"
                  alt="Student at Pragati Pratishthan Hearing Impaired School in school uniform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="p-6 space-y-2.5 border-t border-line">
                <h2 className="font-serif-display font-bold text-xl text-ink">
                  Every Contribution Amplifies a Voice
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  Your kindness and generosity help integrate these special
                  children into the mainstream—offering them sign language,
                  speech therapy, Warli art, Karate, and residential care in
                  Jawhar.
                </p>
              </figcaption>
            </figure>

            <div className="border-t-2 border-espresso pt-4 text-xs text-muted space-y-1.5 leading-relaxed">
              <p className="font-bold text-ink text-sm">
                Receipt &amp; Bank Transfer Support
              </p>
              <p>
                After transferring via UPI QR or NEFT/IMPS, please call or
                message{" "}
                <a
                  href="tel:+919561597250"
                  className="font-bold text-espresso hover:underline"
                >
                  +91 95615 97250
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:pragatipratishthan7@gmail.com"
                  className="font-bold text-espresso hover:underline"
                >
                  pragatipratishthan7@gmail.com
                </a>{" "}
                for your official donation receipt.
              </p>
            </div>
          </Reveal>

          {/* Right Interactive Sponsorship & Payment Flow */}
          <Reveal className="lg:col-span-8" delay={0.08}>
            <DonateFlow />
          </Reveal>
        </div>
      </section>
    </>
  );
}
