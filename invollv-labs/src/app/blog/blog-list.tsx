"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, SearchX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/section";
import { POSTS, type BlogPost } from "@/lib/blog";

const ALL = "All";

/**
 * Interactive blog index. Holds the active category in state, derives the
 * filter chips from the post catalogue (so they always reflect reality), and
 * renders the featured card only when no specific category is selected.
 */
export function BlogList() {
  const [active, setActive] = useState<string>(ALL);

  const categories = useMemo<string[]>(() => {
    const set = new Set<string>();
    for (const p of POSTS) set.add(p.category);
    return [ALL, ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (active === ALL) return POSTS;
    return POSTS.filter((p) => p.category === active);
  }, [active]);

  // Show the featured slot only on the unfiltered "All" view, so filtered
  // results read as a single uniform grid.
  const featured = active === ALL ? POSTS.find((p) => p.featured) ?? null : null;
  const gridPosts = featured
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  return (
    <>
      <Filters categories={categories} active={active} onChange={setActive} />

      {featured && <Featured post={featured} />}

      <Grid
        posts={gridPosts}
        empty={filtered.length === 0}
        category={active}
        onReset={() => setActive(ALL)}
        showHeading={!featured}
      />
    </>
  );
}

/* ─────────────────── Filters ─────────────────── */
function Filters({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="border-t border-white/[0.06]">
      <div className="container-wide flex flex-wrap items-center gap-2 py-4">
        {categories.map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              aria-pressed={isActive}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand text-white shadow-brand"
                  : "text-white/70 hover:bg-card hover:text-foreground"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────── Featured ─────────────────── */
function Featured({ post }: { post: BlogPost }) {
  return (
    <Section className="border-t border-border">
      <div className="container-wide">
        <Link
          href={`/blog/${post.slug}`}
          className="group block overflow-hidden rounded-3xl border border-border bg-card transition-all hover:border-white/15"
        >
          <article>
            <div className="grid gap-0 md:grid-cols-12">
              <div className="relative aspect-[4/3] overflow-hidden md:col-span-6 md:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-black/10 to-transparent" />
                <div className="absolute left-6 top-6">
                  <Badge className="bg-white text-[#02030E]">
                    {post.category}
                  </Badge>
                </div>
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-6 md:p-12">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Featured · {post.date} · {post.read}
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                  {post.title}
                </h2>
                <p className="mt-4 text-base text-muted-foreground">
                  {post.excerpt}
                </p>
                <div className="mt-7 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand to-[#8A95FF] text-xs font-semibold text-white">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-sm text-foreground">
                      {post.author}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-transform group-hover:translate-x-0.5">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </article>
        </Link>
      </div>
    </Section>
  );
}

/* ─────────────────── Grid ─────────────────── */
function Grid({
  posts,
  empty,
  category,
  onReset,
  showHeading,
}: {
  posts: BlogPost[];
  empty: boolean;
  category: string;
  onReset: () => void;
  showHeading: boolean;
}) {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        {showHeading ? (
          <SectionHeading
            eyebrow={category === ALL ? "Latest" : "Filtered"}
            title={
              category === ALL ? (
                "Recent writing."
              ) : (
                <>
                  Articles in{" "}
                  <span className="italic text-brand">{category}</span>.
                </>
              )
            }
            description={
              category === ALL
                ? undefined
                : `${posts.length} article${posts.length === 1 ? "" : "s"} in this category.`
            }
          />
        ) : (
          <SectionHeading eyebrow="Latest" title="Recent writing." />
        )}

        {empty ? (
          <EmptyState category={category} onReset={onReset} />
        ) : (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-white/15"
              >
                <article className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={a.image}
                      alt={a.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02030E]/55 via-[#02030E]/0 to-[#02030E]/15" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <Badge
                      variant="secondary"
                      className="w-fit bg-brand-soft text-brand"
                    >
                      {a.category}
                    </Badge>
                    <h3 className="mt-4 font-display text-lg leading-snug text-foreground">
                      {a.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {a.read}
                      </span>
                      <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function EmptyState({
  category,
  onReset,
}: {
  category: string;
  onReset: () => void;
}) {
  return (
    <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-white/[0.04] text-white/55">
        <SearchX className="h-5 w-5" />
      </span>
      <h3 className="mt-5 font-display text-xl text-foreground">
        Nothing in <span className="italic text-brand">{category}</span> yet.
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        We have not published in this category yet. Check back soon, or browse
        every article from the start.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-white/90"
      >
        Show all articles <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
