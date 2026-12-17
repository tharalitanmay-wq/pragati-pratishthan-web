import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Package, Phone, ShoppingBag } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProductsGalleryClient } from "@/components/ProductsGalleryClient";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore natural millet food products, tailored cloth items, and traditional Warli art & gifting created by rural women, youth, and students at Pragati Pratishthan, Jawhar.",
};

const PRODUCT_COLLECTIONS = [
  {
    id: "millet-bakery",
    category: "Food & Local Millets (Jawhar)",
    title: "Ragi Cookies, Millet Laddus & Bakery Range",
    highlights: [
      "Homemade Ragi (Nachni) Cookies / Biscuits",
      "Nutritious Millet & Moringa Leaf Laddus",
      "Ragi Instant Dosa Mix & Natural Ragi Flour",
    ],
    description:
      "Prepared fresh in our women-led Jawhar bakery unit using nutritious local finger millet (Raagi), Bhagar, and moringa—generating value addition for local farmers and steady enterprise income for trainees.",
    image: "/images/products/millet-moringa-laddu.jpg",
    imageAlt:
      "Homemade nutritious millet and moringa laddus prepared by women at Pragati Pratishthan Jawhar",
    objectFit: "cover" as const,
  },
  {
    id: "tailoring-craft",
    category: "Jawhar Skill Development Center",
    title: "Stitched Garments & Utility Craft",
    highlights: [
      "Custom cloth bags & daily utility textiles",
      "Uniform & seasonal garment tailoring",
      "Bulk institutional & event orders",
    ],
    description:
      "Women and tribal youth trained at Pragati Pratishthan's Tailoring & Stitching unit in Jawhar create practical stitched garments and utility cloth goods—building small-scale self-employment close to home.",
    image: "/images/programs/tailoring.jpg",
    imageAlt:
      "Women trainees stitching garments at Pragati Pratishthan Skill Development Center in Jawhar",
    objectFit: "cover" as const,
  },
  {
    id: "warli-gifting",
    category: "Students & Rural Women Artisans",
    title: "Warli Art & Purposeful Corporate Gifting",
    highlights: [
      "Traditional Warli artwork & hand-crafted items",
      "Created by Hearing Impaired School students & rural women",
      "Ideal for CSR events, conferences & festive gifting",
    ],
    description:
      "Celebrating indigenous Warli artistic traditions and student craftsmanship, Pragati Pratishthan offers meaningful gifting options created by rural women and children—supporting both cultural pride and dignity of livelihood.",
    image: "/images/programs/edu-activities.jpg",
    imageAlt:
      "Students practicing practical vocational and craft work at Pragati Pratishthan",
    objectFit: "cover" as const,
  },
];

export default function OurProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Livelihood & Community Enterprise"
        title="Our Products"
        description="Every purchase directly supports rural women, Jawhar Skill Development trainees, local millet farmers, and our residential students in Palghar District."
        breadcrumbLabel="Our Products"
        image="/images/products/bakery-kitchen.jpg"
        imageAlt="Women preparing fresh millet bakery and food products in Pragati Pratishthan Jawhar kitchen"
      />

      {/* Product Collections */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#d7e5ea]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                Crafted in Jawhar &amp; Palghar
              </p>
              <h2 className="mt-2 font-serif-display font-bold text-3xl text-[#102a43]">
                Community-Made Products &amp; Gifting
              </h2>
              <p className="mt-3 text-base text-[#334e68] leading-relaxed">
                From nutritious Raagi millet foods to tailored cloth items and
                Warli-inspired gifting, each initiative converts local resources
                and training into sustainable rural livelihoods.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {PRODUCT_COLLECTIONS.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.08} className="h-full">
                <article className="h-full flex flex-col justify-between bg-white border border-[#dce6ec] border-b-4 border-b-[#e0a526] rounded-md overflow-hidden shadow-xs">
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#f5f8fa] border-b border-[#e4edf2] overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8f6203]">
                        {product.category}
                      </p>
                      <h3 className="mt-1.5 font-serif-display font-bold text-2xl text-[#102a43]">
                        {product.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#334e68] leading-relaxed">
                        {product.description}
                      </p>

                      <ul className="mt-5 pt-4 border-t border-[#eef3f6] space-y-2 text-sm text-[#19394b]">
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Package
                              className="w-4 h-4 text-[#d99b18] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#fafcfd] border-t border-[#eef3f6]">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#102a43] hover:text-[#8f6203] transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#d99b18]" aria-hidden="true" />
                      <span>Enquire to Order</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Handmade Bakery & Food Showcase Gallery */}
          <Reveal className="mt-16 pt-12 border-t border-[#e4edf2]">
            <div className="max-w-2xl mb-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                Fresh from Our Jawhar Kitchen
              </p>
              <h2 className="mt-1.5 font-serif-display font-bold text-2xl sm:text-3xl text-[#102a43]">
                Millet Bakery &amp; Nutrition Showcase
              </h2>
              <p className="mt-2 text-sm text-[#4a6270]">
                Click any photograph to view a larger preview of our kitchen and handmade millet products.
              </p>
            </div>
            <ProductsGalleryClient />
          </Reveal>

          {/* Direct Order & CSR Gifting Enquiry Box */}
          <Reveal className="mt-14">
            <div className="bg-[#fafcfd] border border-[#dce6ec] rounded-md p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#8f6203]">
                  Individual &amp; Corporate Orders
                </p>
                <h2 className="mt-1.5 font-serif-display font-bold text-2xl sm:text-3xl text-[#102a43]">
                  Interested in Ordering or CSR Festive Gifting?
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#334e68] leading-relaxed">
                  Availability varies seasonally with harvest batches and student
                  workshops. Contact our Jawhar project office or send an order
                  enquiry directly to confirm current stock and custom gifting
                  requirements.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors"
                >
                  <span>Send Order Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#19394b] pt-1">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#8f6203] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d99b18]" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#8f6203] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#d99b18]" aria-hidden="true" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
