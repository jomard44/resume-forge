import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy | ResumeForge",
  description:
    "ResumeForge privacy policy. Learn how we handle your data, cookies, and advertising practices.",
  alternates: { canonical: "https://resumeforge.site/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]}
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-[var(--color-text-light)] mb-8">
        Last updated: January 2025
      </p>

      <div className="prose max-w-none text-[var(--color-text-light)] space-y-6">
        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Introduction
          </h2>
          <p>
            ResumeForge (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is
            committed to protecting your privacy. This Privacy Policy explains
            how we collect, use, and share information when you use our website
            at resumeforge.site (the &quot;Service&quot;).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Information We Collect
          </h2>
          <p>
            <strong>Resume Data:</strong> All resume content you enter into our
            Resume Builder is processed entirely in your browser. We do not
            transmit or store your resume data on our servers.
          </p>
          <p>
            <strong>Analytics Data:</strong> We use Vercel Analytics to collect
            anonymous usage data including page views, device type, browser, and
            approximate geographic location. This data does not include
            personally identifiable information.
          </p>
          <p>
            <strong>Cookies:</strong> We use essential cookies for site
            functionality and third-party cookies from Google AdSense for
            advertising purposes (see Advertising section below).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            How We Use Information
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>To provide and maintain the Service</li>
            <li>To analyze usage patterns and improve our tools</li>
            <li>To serve relevant advertisements</li>
            <li>To respond to your inquiries</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Advertising
          </h2>
          <p>
            We use Google AdSense to display advertisements. Google may use
            cookies and similar technologies to serve ads based on your prior
            visits to our website or other websites. You can opt out of
            personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-secondary)] underline"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Data Security
          </h2>
          <p>
            Your resume data is processed locally in your browser and is never
            transmitted to our servers. We use industry-standard security
            measures for our website infrastructure. However, no method of
            electronic transmission is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Third-Party Services
          </h2>
          <p>We use the following third-party services:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Vercel Analytics</strong> — Anonymous website analytics
            </li>
            <li>
              <strong>Google AdSense</strong> — Advertising
            </li>
          </ul>
          <p>
            Each of these services has its own privacy policy governing data
            collection.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Your Rights
          </h2>
          <p>
            Depending on your jurisdiction, you may have the right to: access,
            correct, or delete your personal data; opt out of personalized
            advertising; and lodge a complaint with a data protection authority.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Children&apos;s Privacy
          </h2>
          <p>
            Our Service is not directed to individuals under the age of 13. We
            do not knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page
            and updating the &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[var(--color-primary)] mb-2">
            Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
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
