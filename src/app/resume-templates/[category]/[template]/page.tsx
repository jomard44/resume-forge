import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  resumeTemplates,
  getTemplateBySlug,
  getTemplateCategoryBySlug,
  getTemplatesByCategory,
} from "@/lib/data";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ category: string; template: string }>;
}

export async function generateStaticParams() {
  return resumeTemplates.map((t) => ({
    category: t.categorySlug,
    template: t.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { template: templateSlug } = await params;
  const template = getTemplateBySlug(templateSlug);
  if (!template) return {};
  return {
    title: `${template.name} Resume Template - Free Download | ResumeForge`,
    description: template.description,
    alternates: {
      canonical: `https://resumeforge.site/resume-templates/${template.categorySlug}/${template.slug}`,
    },
  };
}

export default async function TemplateDetailPage({ params }: Props) {
  const { category, template: templateSlug } = await params;
  const template = getTemplateBySlug(templateSlug);
  const cat = getTemplateCategoryBySlug(category);
  if (!template || !cat) notFound();

  const siblings = getTemplatesByCategory(category).filter(
    (t) => t.slug !== templateSlug
  );

  const faq = [
    {
      question: `Is the ${template.name} resume template free?`,
      answer:
        "Yes! This template is completely free to use. Create your resume, customize it to your liking, and download it as a PDF — no payment required.",
    },
    {
      question: `Is the ${template.name} template ATS-friendly?`,
      answer:
        "This template is designed with ATS compatibility in mind. It uses standard section headings, clean formatting, and parseable fonts. Use our ATS Resume Checker to verify your completed resume.",
    },
    {
      question: "Can I customize the colors and fonts?",
      answer:
        "Absolutely! Use our Resume Builder to customize the accent colors, fonts, and layout of any template to match your personal brand.",
    },
    {
      question: "What format can I download this template in?",
      answer:
        "You can download your completed resume as a PDF, which is the most widely accepted format for job applications and ATS systems.",
    },
  ];

  const relatedItems = siblings.map((t) => ({
    name: t.name,
    href: `/resume-templates/${category}/${t.slug}`,
    description: t.description,
  }));

  return (
    <PageLayout
      title={template.name}
      description={template.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resume Templates", href: "/resume-templates" },
        { name: cat.name, href: `/resume-templates/${category}` },
        { name: template.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle={`More ${cat.name}`}
    >
      {/* Template preview */}
      <div
        className="w-full aspect-[8.5/11] rounded-lg mb-6 flex items-center justify-center"
        style={{ backgroundColor: `${template.accentColor}08` }}
      >
        <div className="text-center">
          <span className="text-6xl block mb-4">{template.icon}</span>
          <h2
            className="text-xl font-bold"
            style={{ color: template.accentColor }}
          >
            {template.name}
          </h2>
          <p className="text-sm text-[var(--color-text-light)] mt-1">
            {template.style}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/resume-builder" className="rf-btn flex-1 text-center">
          Use This Template — Free
        </Link>
        <Link
          href="/tools/ats-resume-checker"
          className="rf-btn-secondary flex-1 text-center"
        >
          Check ATS Compatibility
        </Link>
      </div>

      {/* Details */}
      <div className="space-y-6">
        <div>
          <h3 className="font-bold text-[var(--color-text)] mb-2">
            About This Template
          </h3>
          <p className="text-[var(--color-text-light)]">
            {template.description}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-[var(--color-text)] mb-2">
            Design Style
          </h3>
          <p className="text-[var(--color-text-light)]">{template.style}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm text-[var(--color-text-light)]">
              Accent Color:
            </span>
            <span
              className="w-6 h-6 rounded-full border border-gray-200"
              style={{ backgroundColor: template.accentColor }}
            />
            <code className="text-xs text-[var(--color-text-light)]">
              {template.accentColor}
            </code>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-[var(--color-text)] mb-2">Best For</h3>
          <ul className="list-disc list-inside text-[var(--color-text-light)] space-y-1 text-sm">
            <li>
              {template.category.replace(" Templates", "")} industry roles
            </li>
            <li>Job applications requiring clean, structured resumes</li>
            <li>Applicant Tracking System (ATS) submissions</li>
            <li>Career professionals at any experience level</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[var(--color-text)] mb-2">
            How to Use This Template
          </h3>
          <ol className="list-decimal list-inside text-[var(--color-text-light)] space-y-2 text-sm">
            <li>
              Click <strong>&quot;Use This Template — Free&quot;</strong> to
              open the Resume Builder
            </li>
            <li>
              Fill in your personal information, work experience, education, and
              skills
            </li>
            <li>Customize the sections to highlight your strengths</li>
            <li>Preview your resume and make any adjustments</li>
            <li>Download your completed resume as a PDF</li>
          </ol>
        </div>
      </div>
    </PageLayout>
  );
}
