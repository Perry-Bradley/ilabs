import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Quote, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/section";
import { POSTS, getPost, type BlogBlock } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found, Invollv Labs" };
  return {
    title: `${post.title}, Invollv Labs`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image],
    },
  };
}

export default async function BlogPostPage(props: Props) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden bg-ink text-white" bleed>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-grid opacity-[0.07]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.10] blur-[180px]"
        />
        <div className="container-wide pb-12 pt-32 md:pb-16 md:pt-40">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs text-white/55 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All writing
          </Link>

          <div className="mt-8 max-w-3xl">
            <Badge className="bg-white/10 text-white">{post.category}</Badge>
            <h1
              className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-balance text-white sm:text-5xl md:text-6xl"
              style={{ fontWeight: 400 }}
            >
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg text-white/70">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3 w-3" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3 w-3" /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" /> {post.read}
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* Cover image */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.imageAlt}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02030E]/45 via-transparent to-transparent" />
          </div>
        </div>
      </Section>

      {/* Article body */}
      <Section>
        <div className="container-wide">
          <article className="mx-auto max-w-3xl">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-[#8A95FF] text-sm font-semibold text-white">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {post.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {post.date} , {post.read}
                  </p>
                </div>
              </div>
              <Button asChild variant="outline">
                <Link href="/blog">
                  All writing <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section className="border-t border-white/[0.06]">
          <div className="container-wide">
            <SectionHeading eyebrow="Keep reading" title="More from the blog." />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-white/15"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.image}
                      alt={r.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02030E]/55 via-transparent to-[#02030E]/15" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <Badge variant="secondary" className="w-fit bg-brand-soft text-brand">
                      {r.category}
                    </Badge>
                    <h3 className="mt-4 font-display text-lg leading-snug text-foreground">
                      {r.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {r.read}
                      </span>
                      <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          className="mt-12 font-display text-3xl leading-tight tracking-tight text-white sm:text-4xl"
          style={{ fontWeight: 400 }}
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          className="mt-10 font-display text-2xl leading-tight tracking-tight text-white sm:text-3xl"
          style={{ fontWeight: 400 }}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className="mt-6 text-[17px] leading-[1.75] text-white/80">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[17px] leading-[1.7] text-white/80"
            >
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-6 space-y-3 ml-0 list-none counter-reset-[step]">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-[17px] leading-[1.7] text-white/80"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand/10 font-mono text-xs font-semibold text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <figure className="mt-10 rounded-2xl border border-white/[0.08] bg-card p-7">
          <Quote className="h-6 w-6 text-brand/40" />
          <blockquote
            className="mt-5 font-display text-2xl leading-snug tracking-tight text-white sm:text-3xl"
            style={{ fontWeight: 400 }}
          >
            &ldquo;{block.text}&rdquo;
          </blockquote>
          {block.attrib && (
            <figcaption className="mt-5 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {block.attrib}
            </figcaption>
          )}
        </figure>
      );
  }
}
