import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerForm } from "@/components/VolunteerForm";
import { Reveal } from "@/components/Reveal";
import { CSR_PARTNERS } from "@/data/site";

export const metadata: Metadata = {
  title: "Join Us — Volunteer & CSR Partnerships",
  description:
    "Register as a volunteer or connect with Pragati Pratishthan for CSR and institutional partnerships in Palghar District.",
};

export default function JoinUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Volunteer & Partner With Us"
        description="Whether you wish to volunteer on the ground in Jawhar or collaborate through CSR and institutional grants, your support creates enduring rural transformation."
        breadcrumbLabel="Get Involved"
        image="/images/education/campus-tree-planting-group.jpg"
        imageAlt="Volunteers and teachers working alongside students at Pragati Pratishthan"
      />

      <section
        id="csr-partnership"
        className="py-16 sm:py-20 bg-[#f4f8fa] border-b border-line"
      >
        <div
          id="volunteer-registration"
          className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Context */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#8f6203]">
                Why Join Pragati Pratishthan
              </p>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink leading-snug">
                Meaningful Grassroots Contribution
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Whether you are passionate about clean drinking water, inclusive
                education for hearing-impaired children, watershed agriculture,
                or youth skill training, there is a place for you in our
                mission across rural Maharashtra.
              </p>

              <ul className="space-y-3 text-sm text-ink pt-2 border-t border-line">
                {[
                  "Teaching, speech therapy, or arts & sports workshops",
                  "Digital literacy, career mentoring & vocational training",
                  "Watershed, solar, and sustainable agriculture projects",
                  "CSR & FCRA-compliant project partnerships",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-espresso shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-line space-y-4">
              <h3 className="text-xs font-semibold text-ink tracking-wide">
                Trusted CSR &amp; Institutional Partners
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-5 items-center bg-white border border-line rounded-xs p-5">
                {CSR_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="h-11 flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity"
                    title={partner.name}
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={96}
                      height={40}
                      className="object-contain max-h-9 w-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal
            className="lg:col-span-7 bg-white border border-line rounded-xs p-6 sm:p-10"
            delay={0.08}
          >
            <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink mb-2">
              Register Your Interest
            </h2>
            <p className="text-sm text-muted mb-6">
              Choose Volunteer Registration or CSR / Institutional Partner below
              and submit your details.
            </p>
            <Suspense fallback={null}>
              <VolunteerForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}
