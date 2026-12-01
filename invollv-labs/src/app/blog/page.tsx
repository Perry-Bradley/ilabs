import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section, SectionEyebrow } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { BlogList } from "./blog-list";

export const metadata: Metadata = {
  title: "Blog, Invollv Labs",
  description:
    "Free knowledge for Cameroon's next generation of digital builders.",
};

export default function BlogPage() {
  return (
    <>
      <Hero />
      <BlogList />
      <Newsletter />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Writing"
      title={
        <>
          Free knowledge.
          <br />
          <span className="italic text-brand">No paywall.</span>
        </>
      }
      description="Practical guides, industry insights and career advice for Cameroon's next generation of digital builders."
    />
  );
}

function Newsletter() {
  return (
    <Section className="border-t border-white/[0.06] bg-brand/[0.04]">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow className="mx-auto">Newsletter</SectionEyebrow>
          <h2 className="mt-6 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Weekly digital skills insights, in your inbox.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Free guides, tool updates and career tips for digital builders in
            Cameroon. No fluff.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <Input type="email" placeholder="you@example.com" className="h-12" />
            <Button
              size="lg"
              className="h-12 bg-brand text-brand-foreground hover:bg-[#4B5BFF]"
            >
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}
