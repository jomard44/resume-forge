import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  resumeExamples,
  getExampleBySlug,
  getExampleCategoryBySlug,
  getExamplesByCategory,
} from "@/lib/data";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ category: string; example: string }>;
}

export async function generateStaticParams() {
  return resumeExamples.map((e) => ({
    category: e.categorySlug,
    example: e.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { example: exampleSlug } = await params;
  const example = getExampleBySlug(exampleSlug);
  if (!example) return {};
  return {
    title: `${example.name} Example & Writing Guide | ResumeForge`,
    description: example.description,
    alternates: {
      canonical: `https://resumeforge.site/resume-examples/${example.categorySlug}/${example.slug}`,
    },
  };
}

export default async function ExampleDetailPage({ params }: Props) {
  const { category, example: exampleSlug } = await params;
  const example = getExampleBySlug(exampleSlug);
  const cat = getExampleCategoryBySlug(category);
  if (!example || !cat) notFound();

  const siblings = getExamplesByCategory(category).filter(
    (e) => e.slug !== exampleSlug
  );

  const faq = [
    {
      question: `How do I write a ${example.title} resume?`,
      answer: `Start with a strong professional summary that highlights your years of experience and key achievements. Include relevant skills like ${example.keySkills.slice(0, 5).join(", ")}. Use quantified bullet points in your experience section.`,
    },
    {
      question: `What skills should a ${example.title} put on their resume?`,
      answer: `Key skills for a ${example.title} resume include: ${example.keySkills.join(", ")}. Prioritize skills mentioned in the job description you're applying for.`,
    },
    {
      question: `How long should a ${example.title} resume be?`,
      answer:
        "For most professionals with up to 10 years of experience, aim for a one-page resume. Senior professionals with 10+ years may use two pages. Focus on the most relevant and impactful information.",
    },
    {
      question: "Can I copy this resume example directly?",
      answer:
        "We recommend using this example as inspiration and a structural guide. Replace the specific details with your own experience, achievements, and metrics. Personalizing your resume makes it more authentic and effective.",
    },
  ];

  const relatedItems = siblings.map((e) => ({
    name: e.name,
    href: `/resume-examples/${category}/${e.slug}`,
    description: e.description,
  }));

  return (
    <PageLayout
      title={example.name}
      description={example.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resume Examples", href: "/resume-examples" },
        {
          name: cat.name,
          href: `/resume-examples/${category}`,
        },
        { name: example.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle={`More ${cat.name} Examples`}
    >
      {/* CTA */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/resume-builder" className="rf-btn flex-1 text-center">
          Build My {example.title} Resume
        </Link>
        <Link
          href="/tools/ats-resume-checker"
          className="rf-btn-secondary flex-1 text-center"
        >
          Check ATS Score
        </Link>
      </div>

      {/* Professional Summary */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-[var(--color-primary)] mb-3">
          Professional Summary Example
        </h2>
        <div className="bg-[var(--color-bg-alt)] rounded-lg p-4 border-l-4 border-[var(--color-accent)]">
          <p className="text-[var(--color-text)] italic leading-relaxed">
            &quot;{example.summaryExample}&quot;
          </p>
        </div>
        <p className="text-xs text-[var(--color-text-light)] mt-2">
          Customize this summary with your own years of experience, specific
          skills, and quantified achievements.
        </p>
      </section>

      {/* Key Skills */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-[var(--color-primary)] mb-3">
          Key Skills for a {example.title}
        </h2>
        <div className="flex flex-wrap gap-2">
          {example.keySkills.map((skill) => (
            <span
              key={skill}
              className="bg-[var(--color-primary)]/5 text-[var(--color-primary)] border border-[var(--color-primary)]/20 px-3 py-1.5 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
        <p className="text-xs text-[var(--color-text-light)] mt-3">
          Include skills that match the job description. Use our{" "}
          <Link
            href="/tools/resume-keyword-optimizer"
            className="text-[var(--color-secondary)] underline"
          >
            Keyword Optimizer
          </Link>{" "}
          to find missing keywords.
        </p>
      </section>

      {/* Experience Highlights */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-[var(--color-primary)] mb-3">
          Experience Bullet Point Examples
        </h2>
        <p className="text-sm text-[var(--color-text-light)] mb-3">
          Use these impactful, quantified bullet points as inspiration for your
          own experience section:
        </p>
        <ul className="space-y-3">
          {example.experienceHighlights.map((h, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-[var(--color-text)] text-sm leading-relaxed">
                {h}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Writing tips */}
      <section className="mb-4">
        <h2 className="text-xl font-bold text-[var(--color-primary)] mb-3">
          {example.title} Resume Writing Tips
        </h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-lg">✅</span>
            <div>
              <h4 className="font-semibold text-sm text-[var(--color-text)]">
                Quantify Your Achievements
              </h4>
              <p className="text-xs text-[var(--color-text-light)]">
                Use specific numbers, percentages, and dollar amounts to
                demonstrate your impact. &quot;Increased revenue by 25%&quot; is
                stronger than &quot;Helped increase revenue.&quot;
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">✅</span>
            <div>
              <h4 className="font-semibold text-sm text-[var(--color-text)]">
                Use Strong Action Verbs
              </h4>
              <p className="text-xs text-[var(--color-text-light)]">
                Start each bullet point with a powerful verb like
                &quot;Developed,&quot; &quot;Implemented,&quot; &quot;Led,&quot;
                or &quot;Optimized.&quot; See our{" "}
                <Link
                  href="/guides/action-verbs"
                  className="text-[var(--color-secondary)] underline"
                >
                  Action Verbs Guide
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">✅</span>
            <div>
              <h4 className="font-semibold text-sm text-[var(--color-text)]">
                Tailor to the Job Description
              </h4>
              <p className="text-xs text-[var(--color-text-light)]">
                Customize your resume for each application. Mirror the language
                and keywords from the job posting to improve your ATS match
                rate.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">✅</span>
            <div>
              <h4 className="font-semibold text-sm text-[var(--color-text)]">
                Keep It Concise
              </h4>
              <p className="text-xs text-[var(--color-text-light)]">
                Recruiters spend an average of 6-7 seconds scanning each resume.
                Lead with your strongest achievements and keep your resume to
                1-2 pages maximum.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
