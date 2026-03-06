import Link from "next/link";
import type { Metadata } from "next";
import { exampleCategories, resumeExamples } from "@/lib/data";
import AdUnit from "@/components/AdUnit";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Resume Examples by Job Title | 20+ Free Samples | ResumeForge",
  description:
    "Browse 20+ real resume examples organized by job title and industry. Each includes a professional summary, key skills, and experience bullet points.",
  alternates: { canonical: "https://resumeforge.site/resume-examples" },
};

export default function ResumeExamplesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Resume Examples" }]}
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
        Resume Examples by Job Title
      </h1>
      <p className="text-[var(--color-text-light)] text-lg mb-8 max-w-3xl">
        Find a resume example for your exact role. Each includes a professional
        summary, skill list, and impactful experience bullet points you can
        customize for your own resume.
      </p>

      <AdUnit slot="examples-top" format="horizontal" />

      {exampleCategories.map((cat) => {
        const examples = resumeExamples.filter(
          (e) => e.categorySlug === cat.slug
        );
        return (
          <section key={cat.slug} className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[var(--color-primary)]">
                <span className="mr-2">{cat.icon}</span>
                {cat.name}
              </h2>
              <Link
                href={`/resume-examples/${cat.slug}`}
                className="text-sm text-[var(--color-secondary)] font-medium hover:underline"
              >
                View All →
              </Link>
            </div>
            <p className="text-[var(--color-text-light)] mb-4">
              {cat.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {examples.map((example) => (
                <Link
                  key={example.slug}
                  href={`/resume-examples/${cat.slug}/${example.slug}`}
                  className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-5 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{example.icon}</span>
                    <h3 className="font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {example.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--color-text-light)] line-clamp-2">
                    {example.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {example.keySkills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-[var(--color-bg-alt)] text-[var(--color-text-light)] px-2 py-0.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {example.keySkills.length > 3 && (
                      <span className="text-xs text-[var(--color-text-light)]">
                        +{example.keySkills.length - 3} more
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <AdUnit slot="examples-bottom" format="horizontal" />
    </div>
  );
}
