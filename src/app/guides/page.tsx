import Link from "next/link";
import type { Metadata } from "next";
import { guides } from "@/lib/data";
import AdUnit from "@/components/AdUnit";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Resume Writing Guides & Career Advice | ResumeForge",
  description:
    "Expert guides on resume writing, formatting, ATS optimization, skills, cover letters, career changes, and more. Free advice from hiring professionals.",
  alternates: { canonical: "https://resumeforge.site/guides" },
};

export default function GuidesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides" }]} />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
        Resume Writing Guides
      </h1>
      <p className="text-[var(--color-text-light)] text-lg mb-8 max-w-3xl">
        Expert guides covering everything you need to know about writing
        resumes, cover letters, and navigating your career. All free.
      </p>

      <AdUnit slot="guides-top" format="horizontal" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
          >
            <span className="text-4xl block mb-3">{guide.icon}</span>
            <h2 className="text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors mb-2">
              {guide.name}
            </h2>
            <p className="text-sm text-[var(--color-text-light)]">
              {guide.description}
            </p>
            <span className="inline-block mt-3 text-sm text-[var(--color-secondary)] font-medium">
              Read Guide →
            </span>
          </Link>
        ))}
      </div>

      <AdUnit slot="guides-bottom" format="horizontal" />
    </div>
  );
}
