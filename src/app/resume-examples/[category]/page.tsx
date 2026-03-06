import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  exampleCategories,
  getExampleCategoryBySlug,
  getExamplesByCategory,
} from "@/lib/data";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return exampleCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getExampleCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.name} Resume Examples | Free Samples | ResumeForge`,
    description: cat.description,
    alternates: {
      canonical: `https://resumeforge.site/resume-examples/${cat.slug}`,
    },
  };
}

export default async function ExampleCategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getExampleCategoryBySlug(category);
  if (!cat) notFound();

  const examples = getExamplesByCategory(category);

  const faq = [
    {
      question: `What ${cat.name.toLowerCase()} resume examples are available?`,
      answer: `We have ${examples.length} ${cat.name.toLowerCase()} resume examples including ${examples.map((e) => e.title).join(", ")}. Each includes a professional summary, key skills, and experience highlights.`,
    },
    {
      question: "Can I use these examples for my own resume?",
      answer:
        "Absolutely! These examples are designed to inspire your own resume. Use the summaries, skills, and bullet points as a starting point, then customize them with your own experience and achievements.",
    },
    {
      question: "How do I adapt an example for my specific role?",
      answer:
        "Start with the example closest to your target job. Replace the specific details with your own experience, adjust the skills list to match the job description, and quantify your achievements wherever possible.",
    },
  ];

  const relatedItems = exampleCategories
    .filter((c) => c.slug !== category)
    .map((c) => ({
      name: c.name,
      href: `/resume-examples/${c.slug}`,
      description: c.description,
    }));

  return (
    <PageLayout
      title={`${cat.name} Resume Examples`}
      description={cat.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resume Examples", href: "/resume-examples" },
        { name: cat.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle="Other Categories"
    >
      <div className="space-y-4">
        {examples.map((example) => (
          <Link
            key={example.slug}
            href={`/resume-examples/${category}/${example.slug}`}
            className="block border border-[var(--color-border)] rounded-lg p-5 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{example.icon}</span>
              <div>
                <h3 className="font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {example.name}
                </h3>
                <p className="text-xs text-[var(--color-text-light)]">
                  {example.title}
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-light)] line-clamp-2 mb-3">
              {example.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {example.keySkills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="text-xs bg-[var(--color-bg-alt)] text-[var(--color-text-light)] px-2 py-0.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
              {example.keySkills.length > 5 && (
                <span className="text-xs text-[var(--color-text-light)]">
                  +{example.keySkills.length - 5} more
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
