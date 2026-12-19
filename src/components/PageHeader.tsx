import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  image,
  imageAlt = "Pragati Pratishthan community initiative",
  imageFit = "cover",
}: PageHeaderProps) {
  return (
    <section className="bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <Reveal className={image ? "lg:col-span-7" : "lg:col-span-9"}>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-muted mb-5"
            >
              <Link href="/" className="hover:text-espresso transition-colors">
                Home
              </Link>
              <ChevronRight
                className="w-3.5 h-3.5 opacity-60"
                aria-hidden="true"
              />
              <span className="text-ink font-semibold">{breadcrumbLabel}</span>
            </nav>

            <p className="text-xs font-semibold text-[#8f6203] tracking-wide mb-2">
              {eyebrow}
            </p>
            <h1 className="font-serif-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-ink tracking-tight leading-[1.16]">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-muted max-w-2xl leading-relaxed">
              {description}
            </p>
          </Reveal>

          {image && (
            <Reveal className="lg:col-span-5" delay={0.08}>
              <div className="relative aspect-[16/10] w-full rounded-xs overflow-hidden border border-line bg-[#f4f8fa]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={
                    imageFit === "contain"
                      ? "object-contain object-center p-1"
                      : "object-cover object-[center_22%]"
                  }
                />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
