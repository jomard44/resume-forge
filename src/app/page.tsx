import Link from "next/link";
import {
  templateCategories,
  exampleCategories,
  resumeTemplates,
  resumeExamples,
  tools,
  guides,
} from "@/lib/data";
import AdUnit from "@/components/AdUnit";

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Build Your Professional
            <br />
            <span className="text-[var(--color-accent-light)]">
              Resume in Minutes
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Free resume builder with professional templates, ATS optimization,
            and job-specific examples. No sign-up required — create, download,
            and land interviews.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/resume-builder"
              className="bg-[var(--color-accent)] text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-[var(--color-accent-light)] transition-colors text-lg"
            >
              Build My Resume — Free
            </Link>
            <Link
              href="/resume-templates"
              className="bg-white/10 border border-white/30 font-semibold px-6 py-3.5 rounded-lg hover:bg-white/20 transition-colors"
            >
              Browse Templates
            </Link>
            <Link
              href="/resume-examples"
              className="bg-white/10 border border-white/30 font-semibold px-6 py-3.5 rounded-lg hover:bg-white/20 transition-colors"
            >
              View Examples
            </Link>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm">
            <div>
              <span className="block text-2xl font-bold">
                {resumeTemplates.length}+
              </span>
              <span className="text-white/70">Templates</span>
            </div>
            <div>
              <span className="block text-2xl font-bold">
                {resumeExamples.length}+
              </span>
              <span className="text-white/70">Resume Examples</span>
            </div>
            <div>
              <span className="block text-2xl font-bold">100%</span>
              <span className="text-white/70">Free PDF Download</span>
            </div>
            <div>
              <span className="block text-2xl font-bold">ATS</span>
              <span className="text-white/70">Optimized</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdUnit slot="home-top" format="horizontal" />

        {/* Template categories */}
        <section className="py-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-2 text-center">
            Resume Templates
          </h2>
          <p className="text-[var(--color-text-light)] text-center mb-8 max-w-2xl mx-auto">
            Choose from professional, modern, creative, simple, and ATS-friendly
            resume templates. All free to use and download.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templateCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/resume-templates/${cat.slug}`}
                className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/resume-templates"
              className="text-[var(--color-secondary)] font-semibold hover:underline"
            >
              View All {resumeTemplates.length} Templates →
            </Link>
          </div>
        </section>

        {/* Resume examples */}
        <section className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-2 text-center">
            Resume Examples by Job Title
          </h2>
          <p className="text-[var(--color-text-light)] text-center mb-8 max-w-2xl mx-auto">
            See real resume examples for your exact job title. Each includes a
            full resume, key skills, and writing tips.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exampleCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/resume-examples/${cat.slug}`}
                className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-lg font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] mt-1">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/resume-examples"
              className="text-[var(--color-secondary)] font-semibold hover:underline"
            >
              View All {resumeExamples.length} Examples →
            </Link>
          </div>
        </section>

        <AdUnit slot="home-mid" format="horizontal" />

        {/* Tools */}
        <section className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-2 text-center">
            Free Resume Tools
          </h2>
          <p className="text-[var(--color-text-light)] text-center mb-8 max-w-2xl mx-auto">
            Optimize your resume with our free ATS checker, keyword analyzer,
            and more.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="bg-white rounded-lg border border-[var(--color-border)] p-4 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{tool.icon}</span>
                  <div>
                    <h3 className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-[var(--color-text-light)] mt-1 line-clamp-2">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Guides */}
        <section className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-2 text-center">
            Career Guides
          </h2>
          <p className="text-[var(--color-text-light)] text-center mb-8 max-w-2xl mx-auto">
            Expert advice on resume writing, formatting, ATS optimization, and
            career strategy.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bg-white rounded-lg border border-[var(--color-border)] p-4 hover:shadow-md hover:border-[var(--color-primary)]/30 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{guide.icon}</span>
                  <div>
                    <h3 className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {guide.name}
                    </h3>
                    <p className="text-xs text-[var(--color-text-light)] mt-1 line-clamp-2">
                      {guide.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AdUnit slot="home-bottom" format="horizontal" />

        {/* Trust section */}
        <section className="py-12 border-t border-[var(--color-border)]">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8 text-center">
            Why Choose ResumeForge?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-[var(--color-accent)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Truly Free — No Bait & Switch</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                Create and download your resume as PDF completely free. No
                paywall after you&apos;ve invested time building it. Ever.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-[var(--color-secondary)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-bold mb-2">ATS-Optimized Templates</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                Every template is built to pass Applicant Tracking Systems. Our
                built-in ATS checker ensures your resume gets seen by humans.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-[var(--color-warning)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Job-Specific Guidance</h3>
              <p className="text-sm text-[var(--color-text-light)]">
                {resumeExamples.length}+ resume examples with role-specific
                keywords, bullet points, and skills for your exact job title.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
