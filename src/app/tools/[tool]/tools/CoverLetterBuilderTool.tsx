"use client";

import { useState, useRef } from "react";

export default function CoverLetterBuilderTool() {
  const [recipientName, setRecipientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [yourName, setYourName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [intro, setIntro] = useState("");
  const [body, setBody] = useState("");
  const [closing, setClosing] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  const generated =
    yourName || companyName || jobTitle || intro || body || closing;

  const handlePrint = () => {
    if (previewRef.current) {
      const printWindow = window.open("", "_blank");
      if (!printWindow) return;
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Cover Letter - ${yourName}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1a1a1a; line-height: 1.7; padding: 60px; max-width: 700px; margin: 0 auto; font-size: 14px; }
            .header { margin-bottom: 30px; }
            .header h1 { font-size: 22px; color: #1E3A5F; }
            .header p { font-size: 12px; color: #666; }
            .date { margin-bottom: 20px; color: #666; font-size: 13px; }
            .recipient { margin-bottom: 20px; font-size: 13px; }
            .salutation { margin-bottom: 15px; }
            .body p { margin-bottom: 12px; }
            .closing { margin-top: 25px; }
            @media print { body { padding: 30px; } }
          </style>
        </head>
        <body>
          ${previewRef.current.innerHTML}
          <script>window.print(); window.close();<\/script>
        </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <p className="text-sm text-[var(--color-text-light)] mb-4">
        Create a professional cover letter in minutes. Fill in the fields below
        and download as PDF.
      </p>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Your Name
            </label>
            <input
              type="text"
              className="rf-input"
              placeholder="John Doe"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Email
            </label>
            <input
              type="email"
              className="rf-input"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Phone
            </label>
            <input
              type="tel"
              className="rf-input"
              placeholder="(555) 123-4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Hiring Manager Name
            </label>
            <input
              type="text"
              className="rf-input"
              placeholder="Jane Smith (or 'Hiring Manager')"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Company Name
            </label>
            <input
              type="text"
              className="rf-input"
              placeholder="Acme Inc."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
              Job Title
            </label>
            <input
              type="text"
              className="rf-input"
              placeholder="Software Engineer"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
            Opening Paragraph
          </label>
          <textarea
            className="rf-input min-h-[80px]"
            placeholder="I am writing to express my enthusiasm for the [Job Title] position at [Company]. With [X years] of experience in [field]..."
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
            Body (Experience & Qualifications)
          </label>
          <textarea
            className="rf-input min-h-[120px]"
            placeholder="In my current role at [Company], I have [achievement]. I bring expertise in [skills] and a proven track record of [accomplishments]..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
            Closing Paragraph
          </label>
          <textarea
            className="rf-input min-h-[60px]"
            placeholder="I am excited about the opportunity to contribute to [Company] and would welcome the chance to discuss how my background aligns with your needs..."
            value={closing}
            onChange={(e) => setClosing(e.target.value)}
          />
        </div>
      </div>

      {generated && (
        <>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[var(--color-primary)]">Preview</h3>
            <button onClick={handlePrint} className="rf-btn text-sm">
              Download PDF
            </button>
          </div>

          <div
            ref={previewRef}
            className="bg-white border border-gray-200 rounded-lg p-8 shadow-lg"
            style={{
              fontFamily: "'Segoe UI', system-ui, sans-serif",
              fontSize: "14px",
              lineHeight: "1.7",
            }}
          >
            <div style={{ marginBottom: "30px" }}>
              <h1 style={{ fontSize: "22px", color: "#1E3A5F" }}>
                {yourName || "Your Name"}
              </h1>
              <p style={{ fontSize: "12px", color: "#666" }}>
                {[email, phone].filter(Boolean).join(" • ")}
              </p>
            </div>

            <p
              style={{ marginBottom: "20px", color: "#666", fontSize: "13px" }}
            >
              {today}
            </p>

            {(recipientName || companyName) && (
              <div style={{ marginBottom: "20px", fontSize: "13px" }}>
                {recipientName && <p>{recipientName}</p>}
                {companyName && <p>{companyName}</p>}
              </div>
            )}

            <p style={{ marginBottom: "15px" }}>
              Dear {recipientName || "Hiring Manager"},
            </p>

            {intro && <p style={{ marginBottom: "12px" }}>{intro}</p>}
            {body && <p style={{ marginBottom: "12px" }}>{body}</p>}
            {closing && <p style={{ marginBottom: "12px" }}>{closing}</p>}

            <div style={{ marginTop: "25px" }}>
              <p>Sincerely,</p>
              <p style={{ fontWeight: "bold", marginTop: "4px" }}>
                {yourName || "Your Name"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
