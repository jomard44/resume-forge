"use client";

import { useState } from "react";

interface ATSResult {
  score: number;
  findings: { type: "good" | "warning" | "bad"; message: string }[];
}

function analyzeATS(text: string): ATSResult {
  const findings: ATSResult["findings"] = [];
  let score = 100;

  // Length check
  const words = text.trim().split(/\s+/).length;
  if (words < 100) {
    findings.push({
      type: "bad",
      message:
        "Resume is too short. Aim for 300-600 words for a one-page resume.",
    });
    score -= 20;
  } else if (words < 300) {
    findings.push({
      type: "warning",
      message: `Resume has ${words} words. Consider adding more detail (aim for 300-600 words).`,
    });
    score -= 10;
  } else if (words > 800) {
    findings.push({
      type: "warning",
      message: `Resume has ${words} words. Consider trimming to keep it concise.`,
    });
    score -= 5;
  } else {
    findings.push({
      type: "good",
      message: `Good resume length: ${words} words.`,
    });
  }

  // Standard sections
  const sections = ["experience", "education", "skills"];
  const sectionAliases: Record<string, string[]> = {
    experience: [
      "experience",
      "work history",
      "employment",
      "professional experience",
    ],
    education: ["education", "academic", "degree"],
    skills: [
      "skills",
      "technical skills",
      "core competencies",
      "proficiencies",
    ],
  };

  const lower = text.toLowerCase();
  for (const section of sections) {
    const found = sectionAliases[section].some((alias) =>
      lower.includes(alias)
    );
    if (found) {
      findings.push({
        type: "good",
        message: `Contains "${section}" section — ATS can parse this.`,
      });
    } else {
      findings.push({
        type: "bad",
        message: `Missing "${section}" section. ATS expects standard section headings.`,
      });
      score -= 15;
    }
  }

  // Contact info
  const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
  const hasPhone = /[\d()+-]{7,}/.test(text);
  if (hasEmail) {
    findings.push({ type: "good", message: "Email address found." });
  } else {
    findings.push({
      type: "bad",
      message:
        "No email address detected. Include your email for recruiter contact.",
    });
    score -= 10;
  }
  if (hasPhone) {
    findings.push({ type: "good", message: "Phone number found." });
  } else {
    findings.push({
      type: "warning",
      message: "No phone number detected. Consider adding one.",
    });
    score -= 5;
  }

  // Quantified achievements
  const numbers = text.match(/\d+%|\$[\d,.]+|\d+\+/g);
  if (numbers && numbers.length >= 3) {
    findings.push({
      type: "good",
      message: `${numbers.length} quantified achievements found. Great for ATS and recruiters!`,
    });
  } else if (numbers && numbers.length > 0) {
    findings.push({
      type: "warning",
      message: `Only ${numbers.length} quantified achievement(s). Try to include more numbers and metrics.`,
    });
    score -= 5;
  } else {
    findings.push({
      type: "bad",
      message:
        "No quantified achievements found. Add specific numbers, percentages, and dollar amounts.",
    });
    score -= 10;
  }

  // Action verbs
  const actionVerbs = [
    "led",
    "managed",
    "developed",
    "created",
    "implemented",
    "designed",
    "achieved",
    "increased",
    "reduced",
    "built",
    "launched",
    "delivered",
    "optimized",
    "improved",
  ];
  const foundVerbs = actionVerbs.filter((v) => lower.includes(v));
  if (foundVerbs.length >= 5) {
    findings.push({
      type: "good",
      message: `Strong action verbs used (${foundVerbs.length} found). ATS-friendly!`,
    });
  } else if (foundVerbs.length > 0) {
    findings.push({
      type: "warning",
      message: `Few action verbs (${foundVerbs.length}). Use more to strengthen bullet points.`,
    });
    score -= 5;
  } else {
    findings.push({
      type: "bad",
      message:
        "No action verbs detected. Start bullet points with verbs like Led, Developed, Achieved.",
    });
    score -= 10;
  }

  return { score: Math.max(0, Math.min(100, score)), findings };
}

export default function ATSResumeCheckerTool() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ATSResult | null>(null);

  const handleCheck = () => {
    if (text.trim().length < 20) return;
    setResult(analyzeATS(text));
  };

  return (
    <div>
      <p className="text-sm text-[var(--color-text-light)] mb-4">
        Paste your resume text below to check its ATS (Applicant Tracking
        System) compatibility. Get an instant score and actionable suggestions.
      </p>

      <textarea
        className="rf-input min-h-[200px] mb-4"
        placeholder="Paste your full resume text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleCheck}
        disabled={text.trim().length < 20}
        className="rf-btn mb-6 disabled:opacity-50"
      >
        Check ATS Compatibility
      </button>

      {result && (
        <div className="space-y-4">
          <div className="text-center p-6 bg-[var(--color-bg-alt)] rounded-lg">
            <p className="text-sm text-[var(--color-text-light)] mb-1">
              ATS Compatibility Score
            </p>
            <span
              className={`score-badge text-4xl font-bold ${
                result.score >= 80
                  ? "score-good"
                  : result.score >= 60
                    ? "score-warning"
                    : "score-bad"
              }`}
            >
              {result.score}/100
            </span>
            <p className="text-sm text-[var(--color-text-light)] mt-2">
              {result.score >= 80
                ? "Your resume is well-optimized for ATS systems!"
                : result.score >= 60
                  ? "Good start, but there's room for improvement."
                  : "Your resume needs significant optimization for ATS."}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-[var(--color-text)]">
              Detailed Analysis
            </h3>
            {result.findings.map((f, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 p-3 rounded-lg text-sm ${
                  f.type === "good"
                    ? "bg-green-50 text-green-800"
                    : f.type === "warning"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-red-50 text-red-800"
                }`}
              >
                <span>
                  {f.type === "good"
                    ? "✅"
                    : f.type === "warning"
                      ? "⚠️"
                      : "❌"}
                </span>
                <p>{f.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
