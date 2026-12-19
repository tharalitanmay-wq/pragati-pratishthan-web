import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Field Stories & Blog",
  description:
    "Stay updated with stories from Pragati Pratishthan's work in inclusive education, clean tap water, and youth skill development across Palghar District.",
};

export default function BlogIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Field Updates"
        title="Stories from the Grassroots"
        description="Read how community-led initiatives in inclusive education, water security, and skill development are transforming lives across Palghar."
        breadcrumbLabel="Stories & Blog"
        image="/images/education/morning-assembly.jpg"
        imageAlt="Students gathered at morning assembly on the Pragati Pratishthan campus"
      />

      <section className="py-16 sm:py-20 bg-[#f4f8fa] border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-9">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08}>
              <article className="group flex flex-col justify-between h-full">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-xs overflow-hidden border border-line mb-4 bg-white">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="text-xs font-medium text-[#8f6203] mb-1.5">
                    {post.category} &middot; {post.publishedAt} &middot; {post.readTime}
                  </p>
                  <h2 className="font-serif-display font-bold text-xl text-ink leading-snug group-hover:text-espresso transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-line">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark underline underline-offset-4 decoration-stone hover:decoration-espresso transition-colors"
                  >
                    <span>Read full article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <VolunteerBanner />
    </>
  );
}
