import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tools, getToolBySlug } from "@/lib/data";
import PageLayout from "@/components/PageLayout";
import ATSResumeCheckerTool from "./tools/ATSResumeCheckerTool";
import ResumeScoreCheckerTool from "./tools/ResumeScoreCheckerTool";
import ResumeKeywordOptimizerTool from "./tools/ResumeKeywordOptimizerTool";
import CoverLetterBuilderTool from "./tools/CoverLetterBuilderTool";
import ResumeToPDFTool from "./tools/ResumeToPDFTool";

interface Props {
  params: Promise<{ tool: string }>;
}

export async function generateStaticParams() {
  return tools.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool: toolSlug } = await params;
  const tool = getToolBySlug(toolSlug);
  if (!tool) return {};
  return {
    title: `${tool.name} - Free Online Tool | ResumeForge`,
    description: tool.description,
    alternates: {
      canonical: `https://resumeforge.site/tools/${tool.slug}`,
    },
  };
}

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  "ats-resume-checker": ATSResumeCheckerTool,
  "resume-score-checker": ResumeScoreCheckerTool,
  "resume-keyword-optimizer": ResumeKeywordOptimizerTool,
  "cover-letter-builder": CoverLetterBuilderTool,
  "resume-to-pdf": ResumeToPDFTool,
};

export default async function ToolPage({ params }: Props) {
  const { tool: toolSlug } = await params;
  const tool = getToolBySlug(toolSlug);
  if (!tool) notFound();

  const ToolComponent = TOOL_COMPONENTS[tool.slug];
  if (!ToolComponent) notFound();

  const faq: { question: string; answer: string }[] = [
    {
      question: `Is the ${tool.name} free?`,
      answer: `Yes! The ${tool.name} is completely free to use. No sign-up, no credit card, no hidden fees.`,
    },
    {
      question: `How does the ${tool.name} work?`,
      answer: tool.description,
    },
    {
      question: "Is my data safe?",
      answer:
        "All processing happens in your browser. Your resume data is never sent to our servers or stored anywhere. Your privacy is fully protected.",
    },
  ];

  const relatedItems = tools
    .filter((t) => t.slug !== toolSlug)
    .map((t) => ({
      name: t.name,
      href: `/tools/${t.slug}`,
      description: t.description,
    }));

  return (
    <PageLayout
      title={tool.name}
      description={tool.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Tools", href: "/tools" },
        { name: tool.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle="More Resume Tools"
      disclaimer="All analysis is performed client-side in your browser. Your resume data is never sent to our servers."
    >
      <ToolComponent />
    </PageLayout>
  );
}
