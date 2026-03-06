"use client";

import { useState } from "react";

interface ScoreResult {
  overall: number;
  categories: { name: string; score: number; feedback: string }[];
}

function scoreResume(text: string): ScoreResult {
  const lower = text.toLowerCase();
  const words = text.trim().split(/\s+/).length;
  const categories: ScoreResult["categories"] = [];

  // Length & formatting
  let lengthScore = 100;
  if (words < 100) lengthScore = 30;
  else if (words < 250) lengthScore = 60;
  else if (words < 300) lengthScore = 80;
  else if (words > 800) lengthScore = 70;
  categories.push({
    name: "Length & Format",
    score: lengthScore,
    feedback:
      words < 250
        ? "Your resume is too short. Add more detail about your experience and skills."
        : words > 800
          ? "Consider trimming your resume. Aim for 1-2 pages."
          : "Good resume length for a professional document.",
  });

  // Content quality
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
    "established",
    "streamlined",
    "collaborated",
    "mentored",
    "analyzed",
  ];
  const foundVerbs = actionVerbs.filter((v) => lower.includes(v));
  const contentScore = Math.min(100, 40 + foundVerbs.length * 8);
  categories.push({
    name: "Content Quality",
    score: contentScore,
    feedback:
      foundVerbs.length >= 5
        ? `Excellent use of action verbs (${foundVerbs.length} found). Your bullet points are impactful.`
        : `Only ${foundVerbs.length} action verb(s) found. Start bullet points with strong verbs to improve impact.`,
  });

  // Quantification
  const numbers = text.match(/\d+%|\$[\d,.]+|\d+\+|\d+x/g);
  const quantScore = Math.min(100, (numbers?.length || 0) * 20 + 20);
  categories.push({
    name: "Quantified Impact",
    score: quantScore,
    feedback:
      (numbers?.length || 0) >= 4
        ? `Great! ${numbers!.length} quantified achievements found. Numbers make your resume stand out.`
        : "Add more numbers, percentages, and dollar amounts to quantify your impact.",
  });

  // ATS readiness
  const hasExperience = ["experience", "work history", "employment"].some((s) =>
    lower.includes(s)
  );
  const hasEducation = ["education", "academic"].some((s) => lower.includes(s));
  const hasSkills = ["skills", "competencies", "proficiencies"].some((s) =>
    lower.includes(s)
  );
  const atsScore =
    (hasExperience ? 33 : 0) + (hasEducation ? 33 : 0) + (hasSkills ? 34 : 0);
  categories.push({
    name: "ATS Readiness",
    score: atsScore,
    feedback:
      atsScore === 100
        ? "All standard section headings present. ATS systems can easily parse your resume."
        : `Missing standard sections: ${[!hasExperience && "Experience", !hasEducation && "Education", !hasSkills && "Skills"].filter(Boolean).join(", ")}`,
  });

  // Contact info
  const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
  const hasPhone = /[\d()+-]{7,}/.test(text);
  const hasLinkedin = lower.includes("linkedin");
  const contactScore =
    (hasEmail ? 40 : 0) + (hasPhone ? 30 : 0) + (hasLinkedin ? 30 : 0);
  categories.push({
    name: "Contact Information",
    score: contactScore,
    feedback:
      contactScore === 100
        ? "All essential contact information present."
        : `Missing: ${[!hasEmail && "email", !hasPhone && "phone", !hasLinkedin && "LinkedIn"].filter(Boolean).join(", ")}`,
  });

  const overall = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  );

  return { overall, categories };
}

export default function ResumeScoreCheckerTool() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ScoreResult | null>(null);

  const handleScore = () => {
    if (text.trim().length < 20) return;
    setResult(scoreResume(text));
  };

  return (
    <div>
      <p className="text-sm text-[var(--color-text-light)] mb-4">
        Paste your resume text below to get a comprehensive score across 5 key
        categories.
      </p>

      <textarea
        className="rf-input min-h-[200px] mb-4"
        placeholder="Paste your full resume text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleScore}
        disabled={text.trim().length < 20}
        className="rf-btn mb-6 disabled:opacity-50"
      >
        Score My Resume
      </button>

      {result && (
        <div className="space-y-4">
          <div className="text-center p-6 bg-[var(--color-bg-alt)] rounded-lg">
            <p className="text-sm text-[var(--color-text-light)] mb-1">
              Overall Resume Score
            </p>
            <span
              className={`score-badge text-5xl font-bold ${
                result.overall >= 80
                  ? "score-good"
                  : result.overall >= 60
                    ? "score-warning"
                    : "score-bad"
              }`}
            >
              {result.overall}
            </span>
            <span className="text-xl text-[var(--color-text-light)]">/100</span>
          </div>

          <div className="space-y-3">
            {result.categories.map((cat) => (
              <div
                key={cat.name}
                className="bg-white border border-[var(--color-border)] rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm text-[var(--color-text)]">
                    {cat.name}
                  </h4>
                  <span
                    className={`text-sm font-bold ${
                      cat.score >= 80
                        ? "text-green-600"
                        : cat.score >= 60
                          ? "text-amber-600"
                          : "text-red-600"
                    }`}
                  >
                    {cat.score}/100
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full ${
                      cat.score >= 80
                        ? "bg-green-500"
                        : cat.score >= 60
                          ? "bg-amber-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--color-text-light)]">
                  {cat.feedback}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
