import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  templateCategories,
  getTemplateCategoryBySlug,
  getTemplatesByCategory,
} from "@/lib/data";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return templateCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getTemplateCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.name} - Free Resume Templates | ResumeForge`,
    description: cat.description,
    alternates: {
      canonical: `https://resumeforge.site/resume-templates/${cat.slug}`,
    },
  };
}

export default async function TemplateCategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getTemplateCategoryBySlug(category);
  if (!cat) notFound();

  const templates = getTemplatesByCategory(category);

  const faq = [
    {
      question: `What are ${cat.name.toLowerCase()}?`,
      answer: cat.description,
    },
    {
      question: `Are these ${cat.name.toLowerCase()} free?`,
      answer:
        "Yes! All resume templates on ResumeForge are 100% free to use and download as PDF. No hidden fees or paywalls.",
    },
    {
      question: `Are ${cat.name.toLowerCase()} ATS-compatible?`,
      answer:
        "All our templates are designed with ATS compatibility in mind. Use our free ATS Resume Checker tool to verify your completed resume.",
    },
  ];

  const relatedItems = templateCategories
    .filter((c) => c.slug !== category)
    .map((c) => ({
      name: c.name,
      href: `/resume-templates/${c.slug}`,
      description: c.description,
    }));

  return (
    <PageLayout
      title={cat.name}
      description={cat.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resume Templates", href: "/resume-templates" },
        { name: cat.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle="Other Template Styles"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((template) => (
          <Link
            key={template.slug}
            href={`/resume-templates/${category}/${template.slug}`}
            className="border border-[var(--color-border)] rounded-lg p-4 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
          >
            <div
              className="w-full h-28 rounded-lg mb-3 flex items-center justify-center text-3xl"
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
    </PageLayout>
  );
}
