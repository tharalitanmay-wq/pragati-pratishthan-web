import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-espresso-deep text-warm/85 border-t border-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <Reveal className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="w-13 h-15 rounded-sm bg-white p-1.5 shrink-0 flex items-center justify-center">
                <Image
                  src="/images/brand/logo.png"
                  alt="Pragati Pratishthan Logo"
                  width={50}
                  height={58}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <span className="block font-serif-display font-bold text-xl text-white">
                  {SITE_INFO.name}
                </span>
                <span className="block text-xs text-[#6ee3f0] font-medium tracking-wide">
                  {SITE_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-warm/85 leading-relaxed max-w-sm">
              Established in {SITE_INFO.foundedYear} by {SITE_INFO.founder}.{" "}
              {SITE_INFO.registrationNote}.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#6ee3f0] hover:text-white underline underline-offset-4 decoration-stone hover:decoration-[#6ee3f0] transition-colors"
                >
                  <span>{s.name === "X (Twitter)" ? "X" : s.name}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Explore Links */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6ee3f0] mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/our-story"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Leadership &amp; Team
                </Link>
              </li>
              <li>
                <Link
                  href="/the-challenge"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  The Challenge
                </Link>
              </li>
              <li>
                <Link
                  href="/our-approach"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/our-impact"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Our Impact
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Field Stories
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Support & Legal */}
          <Reveal className="lg:col-span-2" delay={0.1}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6ee3f0] mb-4">
              Support &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/donate"
                  className="text-[#6ee3f0] hover:text-white font-semibold transition-colors"
                >
                  Donate Now
                </Link>
              </li>
              <li>
                <Link
                  href="/join-us"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Volunteer &amp; CSR
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="text-warm/85 hover:text-white transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Offices & Contact */}
          <Reveal className="lg:col-span-4 space-y-4" delay={0.15}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#6ee3f0] mb-4">
              Offices &amp; Contact
            </h2>
            <div className="space-y-3 text-sm text-warm/85">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#6ee3f0] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-semibold text-white">
                    {SITE_INFO.offices.project.title}
                  </span>
                  <span>{SITE_INFO.offices.project.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#6ee3f0] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-semibold text-white">
                    {SITE_INFO.offices.thane.title}
                  </span>
                  <span>{SITE_INFO.offices.thane.address}</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Phone
                  className="w-4 h-4 text-[#6ee3f0] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={SITE_INFO.phoneHref}
                  className="hover:text-white font-medium transition-colors"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#6ee3f0] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white font-medium transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-espresso-dark bg-[#122a38]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-warm/75">
          <p>
            &copy; {new Date().getFullYear()} {SITE_INFO.name}. All rights
            reserved.
          </p>
          <p>Serving tribal communities across Palghar District since 1972.</p>
        </div>
      </div>
    </footer>
  );
}
