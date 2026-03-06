import Link from "next/link";

const footerLinks = {
  "Resume Tools": [
    { name: "Resume Builder", href: "/resume-builder" },
    { name: "Resume Templates", href: "/resume-templates" },
    { name: "Resume Examples", href: "/resume-examples" },
    { name: "ATS Resume Checker", href: "/tools/ats-resume-checker" },
    { name: "Cover Letter Builder", href: "/tools/cover-letter-builder" },
  ],
  Guides: [
    { name: "How to Write a Resume", href: "/guides/how-to-write-a-resume" },
    { name: "Resume Format Guide", href: "/guides/resume-format-guide" },
    { name: "ATS Resume Guide", href: "/guides/ats-resume-guide" },
    { name: "Resume Skills Guide", href: "/guides/resume-skills-guide" },
    { name: "Action Verbs", href: "/guides/action-verbs" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              ResumeForge
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Build professional resumes for free. No sign-up required, no
              hidden fees — just powerful tools to help you land your dream job.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/90">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/20 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} ResumeForge. All rights reserved.
          </p>
          <p className="text-white/50 text-xs max-w-xl text-center sm:text-right">
            Disclaimer: ResumeForge provides resume templates, examples, and
            tools for informational purposes only. We are not career advisors.
            Results may vary based on your specific circumstances.
          </p>
        </div>
      </div>
    </footer>
  );
}
