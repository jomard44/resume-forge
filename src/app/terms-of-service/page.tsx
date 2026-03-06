import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service | ResumeForge",
  description:
    "ResumeForge terms of service. Read our terms and conditions for using our free resume builder, tools, and content.",
  alternates: { canonical: "https://resumeforge.site/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]}
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-2">
        Terms of Service
      </h1>
      <p className="text-sm text-[var(--color-text-light)] mb-8">
        Last updated: January 2025
      </p>

      <div className="prose max-w-none text-[var(--color-text-light)] space-y-6">
        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Acceptance of Terms
          </h2>
          <p>
            By accessing and using ResumeForge (resumeforge.site), you accept
            and agree to be bound by these Terms of Service. If you do not
            agree, please do not use our Service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Description of Service
          </h2>
          <p>
            ResumeForge provides free online tools for creating, optimizing, and
            downloading resumes and cover letters. Our Service includes a resume
            builder, templates, examples, optimization tools, and career guides.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Use of Service
          </h2>
          <p>You agree to:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Use the Service only for lawful purposes</li>
            <li>Not misuse or attempt to disrupt the Service</li>
            <li>Not use automated systems to access the Service</li>
            <li>
              Not reproduce, distribute, or create derivative works from our
              content without permission
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            User Content
          </h2>
          <p>
            You retain full ownership of any content you create using our tools,
            including resumes and cover letters. Your content is processed
            locally in your browser and is not stored on our servers. You are
            solely responsible for the accuracy and legality of your resume
            content.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Intellectual Property
          </h2>
          <p>
            All content on ResumeForge, including templates, designs, guides,
            tool interfaces, and website design, is the property of ResumeForge
            and is protected by copyright law. The resumes you create using our
            tools are yours to use freely.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Disclaimer of Warranties
          </h2>
          <p>
            The Service is provided &quot;as is&quot; and &quot;as
            available&quot; without warranties of any kind, either express or
            implied. We do not guarantee that our tools will produce specific
            results, including but not limited to job interviews or employment
            offers. Resume effectiveness depends on many factors beyond the
            scope of our tools.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, ResumeForge shall not be
            liable for any indirect, incidental, special, consequential, or
            punitive damages arising from your use of the Service. Our total
            liability shall not exceed the amount you paid for the Service
            (which is $0 for our free tools).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Advertising
          </h2>
          <p>
            ResumeForge displays advertisements through Google AdSense. These
            advertisements help us provide the Service for free. By using the
            Service, you acknowledge the presence of advertisements and agree to
            our use of advertising to support the Service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Changes to Terms
          </h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes will
            be posted on this page with an updated date. Continued use of the
            Service after changes constitutes acceptance of the modified Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Governing Law
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            applicable law, without regard to conflict of law principles.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Contact
          </h2>
          <p>
            For questions about these Terms, please contact us at{" "}
            <a
              href="mailto:contact@resumeforge.site"
              className="text-[var(--color-secondary)] underline"
            >
              contact@resumeforge.site
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
