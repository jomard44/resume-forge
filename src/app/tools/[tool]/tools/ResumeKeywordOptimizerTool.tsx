"use client";

import { useState } from "react";

interface KeywordResult {
  matched: string[];
  missing: string[];
  score: number;
}

function analyzeKeywords(resume: string, jobDesc: string): KeywordResult {
  const resumeLower = resume.toLowerCase();

  // Extract important words from job description (2+ chars, not common words)
  const stopWords = new Set([
    "the",
    "and",
    "for",
    "are",
    "but",
    "not",
    "you",
    "all",
    "can",
    "her",
    "was",
    "one",
    "our",
    "out",
    "has",
    "have",
    "had",
    "will",
    "with",
    "this",
    "that",
    "from",
    "they",
    "been",
    "who",
    "their",
    "what",
    "when",
    "which",
    "would",
    "there",
    "about",
    "also",
    "into",
    "more",
    "other",
    "than",
    "then",
    "them",
    "these",
    "some",
    "such",
    "than",
    "each",
    "make",
    "like",
    "just",
    "over",
    "year",
    "years",
    "able",
    "work",
    "role",
    "team",
    "must",
    "should",
  ]);

  const jobWords = jobDesc
    .toLowerCase()
    .replace(/[^a-z0-9\s+#./]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  // Count frequency
  const freq: Record<string, number> = {};
  for (const w of jobWords) {
    freq[w] = (freq[w] || 0) + 1;
  }

  // Top keywords by frequency (unique, top 20)
  const topKeywords = Object.entries(freq)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 25)
    .map(([word]) => word);

  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of topKeywords) {
    if (resumeLower.includes(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  const score =
    topKeywords.length > 0
      ? Math.round((matched.length / topKeywords.length) * 100)
      : 0;

  return { matched, missing, score };
}

export default function ResumeKeywordOptimizerTool() {
  const [resume, setResume] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState<KeywordResult | null>(null);

  const handleAnalyze = () => {
    if (resume.trim().length < 20 || jobDesc.trim().length < 20) return;
    setResult(analyzeKeywords(resume, jobDesc));
  };

  return (
    <div>
      <p className="text-sm text-[var(--color-text-light)] mb-4">
        Paste your resume and a job description to find missing keywords.
        Matching keywords improves your ATS score and increases interview
        chances.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
            Your Resume
          </label>
          <textarea
            className="rf-input min-h-[180px]"
            placeholder="Paste your resume text..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
            Job Description
          </label>
          <textarea
            className="rf-input min-h-[180px]"
            placeholder="Paste the job description..."
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
          />
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={resume.trim().length < 20 || jobDesc.trim().length < 20}
        className="rf-btn mb-6 disabled:opacity-50"
      >
        Analyze Keywords
      </button>

      {result && (
        <div className="space-y-4">
          <div className="text-center p-6 bg-[var(--color-bg-alt)] rounded-lg">
            <p className="text-sm text-[var(--color-text-light)] mb-1">
              Keyword Match Score
            </p>
            <span
              className={`score-badge text-4xl font-bold ${
                result.score >= 70
                  ? "score-good"
                  : result.score >= 50
                    ? "score-warning"
                    : "score-bad"
              }`}
            >
              {result.score}%
            </span>
            <p className="text-xs text-[var(--color-text-light)] mt-1">
              {result.matched.length} of{" "}
              {result.matched.length + result.missing.length} key terms matched
            </p>
          </div>

          {result.missing.length > 0 && (
            <div>
              <h3 className="font-bold text-[var(--color-text)] mb-2 text-sm">
                ❌ Missing Keywords — Add These to Your Resume
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.missing.map((kw) => (
                  <span
                    key={kw}
                    className="bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full text-sm"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.matched.length > 0 && (
            <div>
              <h3 className="font-bold text-[var(--color-text)] mb-2 text-sm">
                ✅ Matched Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.matched.map((kw) => (
                  <span
                    key={kw}
                    className="bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-sm"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
