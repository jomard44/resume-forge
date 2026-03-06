import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About ResumeForge | Free Resume Builder",
  description:
    "Learn about ResumeForge — a free resume builder helping job seekers create professional, ATS-optimized resumes. Our mission, values, and what makes us different.",
  alternates: { canonical: "https://resumeforge.site/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-6">
        About ResumeForge
      </h1>

      <div className="prose prose-lg max-w-none text-[var(--color-text-light)]">
        <p>
          ResumeForge is a free online resume builder created to help job
          seekers at every stage of their career create professional,
          ATS-optimized resumes — without the frustration of paywalls or overly
          complicated tools.
        </p>

        <h2 className="text-xl font-bold text-[var(--color-primary)] mt-8 mb-3">
          Our Mission
        </h2>
        <p>
          We believe everyone deserves access to high-quality resume tools,
          regardless of their budget. Too many job seekers invest time building
          their resume in a &quot;free&quot; tool, only to hit a paywall at
          download time. That&apos;s not how we operate.
        </p>
        <p>
          ResumeForge is <strong>truly free</strong>. Create your resume, use
          our templates, check your ATS score, and download your PDF — all
          without paying a cent.
        </p>

        <h2 className="text-xl font-bold text-[var(--color-primary)] mt-8 mb-3">
          What We Offer
        </h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Free Resume Builder</strong> — Step-by-step guidance to
            build a professional resume in minutes
          </li>
          <li>
            <strong>15+ Templates</strong> — Professional, modern, creative,
            simple, and ATS-friendly designs
          </li>
          <li>
            <strong>20+ Resume Examples</strong> — Real examples by job title
            with skills and bullet points
          </li>
          <li>
            <strong>Free Resume Tools</strong> — ATS checker, score analyzer,
            keyword optimizer, and more
          </li>
          <li>
            <strong>Expert Guides</strong> — Comprehensive career guides written
            by hiring professionals
          </li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-primary)] mt-8 mb-3">
          How We Stay Free
        </h2>
        <p>
          ResumeForge is supported by non-intrusive advertising. This allows us
          to offer all our tools and content completely free while keeping the
          lights on. We&apos;ll never put your resume behind a paywall.
        </p>

        <h2 className="text-xl font-bold text-[var(--color-primary)] mt-8 mb-3">
          Your Privacy
        </h2>
        <p>
          Your resume data stays in your browser. We don&apos;t store your
          personal information on our servers. All processing — from ATS
          checking to PDF generation — happens client-side. Read our{" "}
          <Link
            href="/privacy-policy"
            className="text-[var(--color-secondary)] underline"
          >
            Privacy Policy
          </Link>{" "}
          for complete details.
        </p>

        <div className="mt-8 text-center">
          <Link href="/resume-builder" className="rf-btn text-lg px-8 py-3">
            Build Your Resume — Free
          </Link>
        </div>
      </div>
    </div>
  );
}
