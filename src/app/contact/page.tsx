import type { Metadata } from "next";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Pragati Pratishthan's Jawhar Project Office or Thane Office by phone, email, or message.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Pragati Pratishthan"
        description="Have questions about donations, receipts, school visits, volunteering, or CSR collaborations? Reach out to our offices in Jawhar and Thane."
        breadcrumbLabel="Contact"
        image="/images/programs/farmers-meet.jpg"
        imageAlt="Community members and Pragati Pratishthan coordinators meeting in Jawhar"
      />

      <section className="py-16 sm:py-20 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Visible Contact Information */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#8f6203]">
                  Direct Channels
                </p>
                <h2 className="mt-1 font-serif-display font-bold text-2xl text-ink">
                  Offices &amp; Helpline
                </h2>
              </div>

              <div className="divide-y divide-line border-t border-b border-line text-sm">
                <div className="py-4 flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-espresso shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-ink">
                      {SITE_INFO.offices.project.title}
                    </p>
                    <p className="text-muted mt-0.5 leading-relaxed">
                      {SITE_INFO.offices.project.address}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-clay-dark shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-ink">
                      {SITE_INFO.offices.thane.title}
                    </p>
                    <p className="text-muted mt-0.5 leading-relaxed">
                      {SITE_INFO.offices.thane.address}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-espresso shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-ink">Phone / Helpline</p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-espresso font-semibold hover:underline mt-0.5 inline-block"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-espresso shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-ink">Email Address</p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-espresso font-semibold hover:underline mt-0.5 inline-block"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Campus Map Embed */}
            <div className="bg-white border border-line rounded-xs overflow-hidden">
              <div className="aspect-[16/11] w-full bg-warm">
                <iframe
                  src={SITE_INFO.offices.campus.mapEmbedUrl}
                  title="Pragati Pratishthan Yeshwant Nagar Jawhar Location Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 py-3 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="text-muted font-medium">
                  {SITE_INFO.offices.campus.address}
                </span>
                <a
                  href={SITE_INFO.offices.campus.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-espresso hover:text-espresso-dark shrink-0"
                >
                  <span>Open Map</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal
            className="lg:col-span-7 bg-white border border-line rounded-xs p-6 sm:p-10"
            delay={0.08}
          >
            <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-ink mb-2">
              Write to Us
            </h2>
            <p className="text-sm text-muted mb-6">
              Send us a message and our team in Jawhar or Thane will get back to
              you.
            </p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
