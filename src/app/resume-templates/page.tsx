import Link from "next/link";
import type { Metadata } from "next";
import { templateCategories, resumeTemplates } from "@/lib/data";
import AdUnit from "@/components/AdUnit";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title:
    "Free Resume Templates | Professional, Modern & ATS-Friendly | ResumeForge",
  description:
    "Browse 15+ free resume templates organized by style. Choose from professional, modern, creative, simple, and ATS-friendly designs. Download as PDF.",
  alternates: { canonical: "https://resumeforge.site/resume-templates" },
};

export default function ResumeTemplatesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Resume Templates" }]}
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
        Free Resume Templates
      </h1>
      <p className="text-[var(--color-text-light)] text-lg mb-8 max-w-3xl">
        Choose from {resumeTemplates.length}+ professionally designed resume
        templates. Every template is free to use, ATS-tested, and available for
        instant download as PDF.
      </p>

      <AdUnit slot="templates-top" format="horizontal" />

      {templateCategories.map((cat) => {
        const templates = resumeTemplates.filter(
          (t) => t.categorySlug === cat.slug
        );
        return (
          <section key={cat.slug} className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[var(--color-primary)]">
                <span className="mr-2">{cat.icon}</span>
                {cat.name}
              </h2>
              <Link
                href={`/resume-templates/${cat.slug}`}
                className="text-sm text-[var(--color-secondary)] font-medium hover:underline"
              >
                View All →
              </Link>
            </div>
            <p className="text-[var(--color-text-light)] mb-4">
              {cat.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {templates.map((template) => (
                <Link
                  key={template.slug}
                  href={`/resume-templates/${cat.slug}/${template.slug}`}
                  className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-5 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
                >
                  <div
                    className="w-full h-32 rounded-lg mb-3 flex items-center justify-center text-4xl"
                    style={{ backgroundColor: `${template.accentColor}10` }}
                  >
                    {template.icon}
                  </div>
                  <h3 className="font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                    {template.name}
                  </h3>
                  <p className="text-sm text-[var(--color-text-light)] mt-1 line-clamp-2">
                    {template.description}
                  </p>
                  <span
                    className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${template.accentColor}15`,
                      color: template.accentColor,
                    }}
                  >
                    {template.style}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <AdUnit slot="templates-bottom" format="horizontal" />
    </div>
  );
}
