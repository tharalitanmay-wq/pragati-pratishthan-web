import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { VolunteerBanner } from "@/components/VolunteerBanner";
import { Reveal } from "@/components/Reveal";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Story Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso hover:text-espresso-dark mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Stories</span>
            </Link>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-clay-dark">
                {post.category} &bull; {post.publishedAt} &bull; {post.readTime}
              </p>

              <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
                {post.title}
              </h1>
              <p className="text-lg text-muted font-medium">{post.subtitle}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative aspect-[16/9] w-full rounded-md overflow-hidden border border-line my-8">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="space-y-5 text-base sm:text-lg text-ink/90 leading-relaxed">
            {post.paragraphs.map((para, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-display font-bold text-xl text-ink">
                  Inspired by this work?
                </h2>
                <p className="text-sm text-muted mt-1">
                  Support our active programs in Palghar District today.
                </p>
              </div>
              <Link
                href="/donate"
                className="inline-flex items-center justify-center bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-6 py-3 rounded-md shrink-0 transition-colors"
              >
                Support This Cause
              </Link>
            </div>
          </Reveal>
        </div>
      </article>

      <VolunteerBanner />
    </>
  );
}
