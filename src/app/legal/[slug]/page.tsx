import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Section, SectionEyebrow } from "@/components/section";

type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string }[];
};

const DOCS: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How we collect, use and protect your personal data at Invollv Labs.",
    updated: "Last updated: 12 January 2026",
    sections: [
      { heading: "Data we collect", body: "We collect the information you provide when you fill out our application form, contact form, or newsletter subscription. This includes your name, email address, phone/WhatsApp number, city, and the details you share about your goals." },
      { heading: "How we use your data", body: "We use your data to review your application, communicate with you about cohorts, and send updates you have consented to receive. We do not sell your data, ever." },
      { heading: "Third-party tools", body: "We use industry-standard services including Google Analytics, WhatsApp Business, and email service providers. These tools may collect anonymised usage data subject to their own privacy policies." },
      { heading: "Student records", body: "Enrolled student data is handled with strict confidentiality. Records are stored securely and accessed only by Invollv Labs staff for educational and administrative purposes." },
      { heading: "Your rights", body: "You may request access to, correction of, or deletion of your personal data at any time. Email privacy@invollv.com with your request and we will respond within 14 days." },
      { heading: "Contact", body: "Questions about this policy? Email privacy@invollv.com or write to us at Invollv Labs, Buea, Cameroon." },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    description: "The terms that govern enrolment in Invollv Labs programmes.",
    updated: "Last updated: 12 January 2026",
    sections: [
      { heading: "Enrolment", body: "Enrolment is confirmed once your application is accepted and your first payment is received. Spots are non-transferable." },
      { heading: "Refund policy", body: "A full refund is available within the first 7 days of the course. After that, monthly plan students may withdraw at the end of any month. One-time payment students may receive a pro-rated refund up to the midpoint of the course." },
      { heading: "Attendance requirements", body: "Students are expected to attend all scheduled sessions. Up to 3 absences are allowed per course. Beyond that, completion of additional make-up work may be required to graduate." },
      { heading: "Code of conduct", body: "All students agree to abide by the Invollv Labs Code of Conduct. Violations may result in removal from the programme without refund." },
      { heading: "Scholarships", body: "Scholarship recipients agree to attend all sessions and complete capstone projects on time. Scholarships are reviewed cohort-by-cohort and are not guaranteed for future programmes." },
      { heading: "Intellectual property", body: "All course materials are the intellectual property of Invollv Labs. Students retain full ownership of the work they create during the programme." },
    ],
  },
  {
    slug: "code-of-conduct",
    title: "Code of Conduct",
    description: "Our community standards for a safe, inclusive learning environment.",
    updated: "Last updated: 12 January 2026",
    sections: [
      { heading: "Anti-harassment policy", body: "Invollv Labs is committed to providing a harassment-free environment for everyone, regardless of gender, gender identity, sexual orientation, disability, physical appearance, body size, race, ethnicity, religion, age, or political beliefs." },
      { heading: "Inclusive language", body: "We expect all students, mentors and staff to use inclusive language in classes, written work, online channels and in the lab." },
      { heading: "Reporting", body: "If you experience or witness any behaviour that violates this code, please report it confidentially to conduct@invollv.com. All reports are taken seriously and reviewed promptly." },
      { heading: "Gender equity commitment", body: "We are committed to a target of at least 40% women enrolled in every cohort. Our scholarship programme prioritises gender balance and access for under-represented groups." },
      { heading: "Safety standards", body: "The Invollv Labs lab and digital spaces are maintained as safe environments. Inappropriate behaviour, harassment, or unsafe practices result in immediate review and possible removal." },
      { heading: "Continued learning", body: "We update this code regularly with student input. Suggestions are welcomed at conduct@invollv.com." },
    ],
  },
];

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(
  props: PageProps<"/legal/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const doc = DOCS.find((d) => d.slug === slug);
  if (!doc) return { title: "Legal" };
  return { title: `${doc.title} — Invollv Labs`, description: doc.description };
}

export default async function LegalPage(props: PageProps<"/legal/[slug]">) {
  const { slug } = await props.params;
  const doc = DOCS.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <Section className="border-t border-white/[0.06]" bleed>
      <div className="container-wide py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>›</span>
            <span className="text-brand">{doc.title}</span>
          </div>

          <div className="mt-7 flex items-center gap-2">
            {DOCS.map((d) => (
              <Link
                key={d.slug}
                href={`/legal/${d.slug}`}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  d.slug === doc.slug
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:bg-secondary"
                }`}
              >
                {d.title}
              </Link>
            ))}
          </div>

          <h1 className="mt-10 font-display text-5xl leading-tight tracking-tight text-foreground sm:text-6xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{doc.updated}</p>

          <div className="mt-10 space-y-4">
            {doc.sections.map((s) => (
              <article key={s.heading} className="rounded-2xl border border-border bg-card p-7">
                <h2 className="font-display text-xl text-foreground">{s.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
