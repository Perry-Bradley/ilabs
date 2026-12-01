"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/lib/blog";

const CATEGORIES = [
  "All",
  "Skill guide",
  "Career & freelancing",
  "African tech",
  "Tools",
  "Student story",
];

type Props = {
  posts: BlogPost[];
};

export function BlogClient({ posts }: Props) {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(6);

  const filtered =
    active === "All"
      ? posts
      : posts.filter(
          (p) =>
            // fuzzy category match so "Career & freelancing" catches "Career"
            p.category.toLowerCase().includes(active.toLowerCase()) ||
            active.toLowerCase().includes(p.category.toLowerCase())
        );

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <>
      {/* ─── Filter pills ─── */}
      <div className="border-t border-white/[0.06]">
        <div className="container-wide flex flex-wrap items-center gap-2 py-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setVisible(6); // reset pagination on filter change
              }}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-brand text-white"
                  : "text-white/70 hover:bg-card hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Grid ─── */}
      <section className="border-t border-white/[0.06] py-16 md:py-20">
        <div className="container-wide">
          {shown.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-muted-foreground">
                No articles in <span className="text-foreground font-medium">{active}</span> yet.
              </p>
              <button
                onClick={() => setActive("All")}
                className="mt-4 text-sm text-brand hover:underline"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((a) => (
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

              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisible((v) => v + 6)}
                  >
                    Load more articles
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
