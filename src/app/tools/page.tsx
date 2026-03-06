import Link from "next/link";
import type { Metadata } from "next";
import { tools } from "@/lib/data";
import AdUnit from "@/components/AdUnit";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Free Resume Tools | ATS Checker, Score Checker & More | ResumeForge",
  description:
    "Free resume optimization tools: ATS compatibility checker, resume score checker, keyword optimizer, cover letter builder, and PDF converter.",
  alternates: { canonical: "https://resumeforge.site/tools" },
};

export default function ToolsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools" }]} />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-3">
        Free Resume Tools
      </h1>
      <p className="text-[var(--color-text-light)] text-lg mb-8 max-w-3xl">
        Optimize your resume with our free tools. Check ATS compatibility,
        analyze your resume score, find missing keywords, and more.
      </p>

      <AdUnit slot="tools-top" format="horizontal" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
          >
            <span className="text-4xl block mb-3">{tool.icon}</span>
            <h2 className="text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors mb-2">
              {tool.name}
            </h2>
            <p className="text-sm text-[var(--color-text-light)]">
              {tool.description}
            </p>
            <span className="inline-block mt-3 text-sm text-[var(--color-secondary)] font-medium">
              Use Free Tool →
            </span>
          </Link>
        ))}
      </div>

      <AdUnit slot="tools-bottom" format="horizontal" />
    </div>
  );
}
