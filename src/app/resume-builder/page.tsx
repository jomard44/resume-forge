"use client";

import { useState, useRef } from "react";
import AdUnit from "@/components/AdUnit";
import Breadcrumbs from "@/components/Breadcrumbs";

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  graduationDate: string;
  gpa: string;
}

type Step =
  | "personal"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "preview";

const STEPS: { key: Step; label: string }[] = [
  { key: "personal", label: "Personal Info" },
  { key: "summary", label: "Summary" },
  { key: "experience", label: "Experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "preview", label: "Preview" },
];

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

export default function ResumeBuilderPage() {
  const [currentStep, setCurrentStep] = useState<Step>("personal");
  const previewRef = useRef<HTMLDivElement>(null);

  const [personal, setPersonal] = useState<PersonalInfo>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
  });

  const [summary, setSummary] = useState("");

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: generateId(),
      company: "",
      title: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    },
  ]);

  const [educations, setEducations] = useState<Education[]>([
    {
      id: generateId(),
      school: "",
      degree: "",
      field: "",
      graduationDate: "",
      gpa: "",
    },
  ]);

  const [skills, setSkills] = useState<string[]>([""]);

  const currentIndex = STEPS.findIndex((s) => s.key === currentStep);

  const goNext = () => {
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1].key);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1].key);
    }
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: generateId(),
        company: "",
        title: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        bullets: [""],
      },
    ]);
  };

  const removeExperience = (id: string) => {
    if (experiences.length > 1)
      setExperiences(experiences.filter((e) => e.id !== id));
  };

  const updateExperience = (
    id: string,
    field: string,
    value: string | boolean
  ) => {
    setExperiences(
      experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const addBullet = (expId: string) => {
    setExperiences(
      experiences.map((e) =>
        e.id === expId ? { ...e, bullets: [...e.bullets, ""] } : e
      )
    );
  };

  const updateBullet = (expId: string, idx: number, value: string) => {
    setExperiences(
      experiences.map((e) =>
        e.id === expId
          ? {
              ...e,
              bullets: e.bullets.map((b, i) => (i === idx ? value : b)),
            }
          : e
      )
    );
  };

  const removeBullet = (expId: string, idx: number) => {
    setExperiences(
      experiences.map((e) =>
        e.id === expId
          ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) }
          : e
      )
    );
  };

  const addEducation = () => {
    setEducations([
      ...educations,
      {
        id: generateId(),
        school: "",
        degree: "",
        field: "",
        graduationDate: "",
        gpa: "",
      },
    ]);
  };

  const removeEducation = (id: string) => {
    if (educations.length > 1)
      setEducations(educations.filter((e) => e.id !== id));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setEducations(
      educations.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const addSkill = () => setSkills([...skills, ""]);

  const updateSkill = (idx: number, value: string) => {
    setSkills(skills.map((s, i) => (i === idx ? value : s)));
  };

  const removeSkill = (idx: number) => {
    if (skills.length > 1) setSkills(skills.filter((_, i) => i !== idx));
  };

  const handlePrint = () => {
    if (previewRef.current) {
      const printWindow = window.open("", "_blank");
      if (!printWindow) return;
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${personal.fullName || "Resume"} - Resume</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1a1a1a; line-height: 1.5; padding: 40px; max-width: 800px; margin: 0 auto; }
            h1 { font-size: 28px; color: #1E3A5F; margin-bottom: 4px; }
            h2 { font-size: 16px; color: #1E3A5F; border-bottom: 2px solid #1E3A5F; padding-bottom: 4px; margin: 18px 0 10px; text-transform: uppercase; letter-spacing: 1px; }
            h3 { font-size: 14px; color: #333; }
            .contact { font-size: 12px; color: #555; margin-bottom: 12px; }
            .contact span { margin-right: 12px; }
            .summary { font-size: 13px; color: #333; margin-bottom: 8px; }
            .entry { margin-bottom: 14px; }
            .entry-header { display: flex; justify-content: space-between; align-items: baseline; }
            .entry-header .dates { font-size: 12px; color: #666; }
            .entry-sub { font-size: 12px; color: #555; margin-bottom: 4px; }
            ul { padding-left: 18px; }
            li { font-size: 13px; color: #333; margin-bottom: 3px; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 6px; }
            .skill-tag { font-size: 12px; background: #f0f4f8; padding: 3px 10px; border-radius: 4px; color: #1E3A5F; }
            @media print { body { padding: 20px; } }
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

  const filledSkills = skills.filter((s) => s.trim());
  const filledExperiences = experiences.filter(
    (e) => e.company.trim() || e.title.trim()
  );
  const filledEducations = educations.filter(
    (e) => e.school.trim() || e.degree.trim()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Resume Builder" }]}
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] mb-2">
        Free Resume Builder
      </h1>
      <p className="text-[var(--color-text-light)] text-lg mb-6">
        Build a professional, ATS-optimized resume in minutes. Fill in your
        details, preview, and download as PDF — completely free.
      </p>

      <AdUnit slot="builder-top" format="horizontal" />

      {/* Step indicator */}
      <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2">
        {STEPS.map((step, i) => (
          <button
            key={step.key}
            onClick={() => setCurrentStep(step.key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              step.key === currentStep
                ? "bg-[var(--color-primary)] text-white"
                : i < currentIndex
                  ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                  : "bg-gray-100 text-[var(--color-text-light)]"
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                i < currentIndex
                  ? "bg-[var(--color-accent)] text-white"
                  : step.key === currentStep
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 text-gray-500"
              }`}
            >
              {i < currentIndex ? "✓" : i + 1}
            </span>
            <span className="hidden sm:inline">{step.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-6 mb-8">
        {/* Personal Info */}
        {currentStep === "personal" && (
          <div>
            <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  className="rf-input"
                  placeholder="John Doe"
                  value={personal.fullName}
                  onChange={(e) =>
                    setPersonal({ ...personal, fullName: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  className="rf-input"
                  placeholder="john@example.com"
                  value={personal.email}
                  onChange={(e) =>
                    setPersonal({ ...personal, email: e.target.value })
                  }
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
                  value={personal.phone}
                  onChange={(e) =>
                    setPersonal({ ...personal, phone: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  className="rf-input"
                  placeholder="New York, NY"
                  value={personal.location}
                  onChange={(e) =>
                    setPersonal({ ...personal, location: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  className="rf-input"
                  placeholder="linkedin.com/in/johndoe"
                  value={personal.linkedin}
                  onChange={(e) =>
                    setPersonal({ ...personal, linkedin: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  Website / Portfolio
                </label>
                <input
                  type="url"
                  className="rf-input"
                  placeholder="johndoe.com"
                  value={personal.website}
                  onChange={(e) =>
                    setPersonal({ ...personal, website: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        {currentStep === "summary" && (
          <div>
            <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
              Professional Summary
            </h2>
            <p className="text-sm text-[var(--color-text-light)] mb-3">
              Write 2-4 sentences highlighting your experience, key skills, and
              career achievements. This is the first thing recruiters read.
            </p>
            <textarea
              className="rf-input min-h-[120px]"
              placeholder="Results-driven professional with X+ years of experience in..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
            <p className="text-xs text-[var(--color-text-light)] mt-2">
              {summary.length}/500 characters •{" "}
              {summary.length < 100
                ? "Too short — aim for 150-300 characters"
                : summary.length > 400
                  ? "Getting long — try to be concise"
                  : "Good length!"}
            </p>
          </div>
        )}

        {/* Experience */}
        {currentStep === "experience" && (
          <div>
            <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
              Work Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp, expIdx) => (
                <div
                  key={exp.id}
                  className="border border-[var(--color-border)] rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-[var(--color-text)]">
                      Position {expIdx + 1}
                    </h3>
                    {experiences.length > 1 && (
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="text-red-500 text-xs hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Job Title"
                      value={exp.title}
                      onChange={(e) =>
                        updateExperience(exp.id, "title", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(exp.id, "company", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Location"
                      value={exp.location}
                      onChange={(e) =>
                        updateExperience(exp.id, "location", e.target.value)
                      }
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        className="rf-input flex-1"
                        placeholder="Start Date"
                        value={exp.startDate}
                        onChange={(e) =>
                          updateExperience(exp.id, "startDate", e.target.value)
                        }
                      />
                      <input
                        type="text"
                        className="rf-input flex-1"
                        placeholder={exp.current ? "Present" : "End Date"}
                        value={exp.current ? "Present" : exp.endDate}
                        disabled={exp.current}
                        onChange={(e) =>
                          updateExperience(exp.id, "endDate", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-sm text-[var(--color-text)] mb-3">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) =>
                        updateExperience(exp.id, "current", e.target.checked)
                      }
                    />
                    I currently work here
                  </label>
                  <div>
                    <label className="text-sm font-medium text-[var(--color-text)] mb-2 block">
                      Bullet Points
                    </label>
                    {exp.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex gap-2 mb-2">
                        <span className="text-[var(--color-text-light)] mt-2">
                          •
                        </span>
                        <input
                          type="text"
                          className="rf-input flex-1"
                          placeholder="Describe an achievement or responsibility..."
                          value={bullet}
                          onChange={(e) =>
                            updateBullet(exp.id, bIdx, e.target.value)
                          }
                        />
                        {exp.bullets.length > 1 && (
                          <button
                            onClick={() => removeBullet(exp.id, bIdx)}
                            className="text-red-400 hover:text-red-600 text-sm px-1"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={() => addBullet(exp.id)}
                      className="text-[var(--color-secondary)] text-sm hover:underline"
                    >
                      + Add Bullet Point
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={addExperience}
              className="mt-4 rf-btn-secondary text-sm"
            >
              + Add Another Position
            </button>
          </div>
        )}

        {/* Education */}
        {currentStep === "education" && (
          <div>
            <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
              Education
            </h2>
            <div className="space-y-4">
              {educations.map((edu, eduIdx) => (
                <div
                  key={edu.id}
                  className="border border-[var(--color-border)] rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-[var(--color-text)]">
                      Education {eduIdx + 1}
                    </h3>
                    {educations.length > 1 && (
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="text-red-500 text-xs hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="School Name"
                      value={edu.school}
                      onChange={(e) =>
                        updateEducation(edu.id, "school", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Degree (e.g., Bachelor of Science)"
                      value={edu.degree}
                      onChange={(e) =>
                        updateEducation(edu.id, "degree", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Field of Study"
                      value={edu.field}
                      onChange={(e) =>
                        updateEducation(edu.id, "field", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="Graduation Date"
                      value={edu.graduationDate}
                      onChange={(e) =>
                        updateEducation(
                          edu.id,
                          "graduationDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      type="text"
                      className="rf-input"
                      placeholder="GPA (optional)"
                      value={edu.gpa}
                      onChange={(e) =>
                        updateEducation(edu.id, "gpa", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={addEducation}
              className="mt-4 rf-btn-secondary text-sm"
            >
              + Add Another Education
            </button>
          </div>
        )}

        {/* Skills */}
        {currentStep === "skills" && (
          <div>
            <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4">
              Skills
            </h2>
            <p className="text-sm text-[var(--color-text-light)] mb-3">
              Add your technical and soft skills. Include skills from the job
              description to improve your ATS score.
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <input
                    type="text"
                    className="rf-input !w-40"
                    placeholder="e.g. JavaScript"
                    value={skill}
                    onChange={(e) => updateSkill(idx, e.target.value)}
                  />
                  {skills.length > 1 && (
                    <button
                      onClick={() => removeSkill(idx)}
                      className="text-red-400 hover:text-red-600 text-sm px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={addSkill}
              className="text-[var(--color-secondary)] text-sm hover:underline"
            >
              + Add Skill
            </button>
          </div>
        )}

        {/* Preview */}
        {currentStep === "preview" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                Resume Preview
              </h2>
              <button onClick={handlePrint} className="rf-btn text-sm">
                Download PDF
              </button>
            </div>

            <div
              ref={previewRef}
              className="bg-white border border-gray-200 rounded-lg p-8 max-w-[800px] mx-auto shadow-lg"
              style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
            >
              {/* Header */}
              <h1
                style={{
                  fontSize: "28px",
                  color: "#1E3A5F",
                  marginBottom: "4px",
                }}
              >
                {personal.fullName || "Your Name"}
              </h1>
              <div
                className="contact"
                style={{
                  fontSize: "12px",
                  color: "#555",
                  marginBottom: "12px",
                }}
              >
                {[
                  personal.email,
                  personal.phone,
                  personal.location,
                  personal.linkedin,
                  personal.website,
                ]
                  .filter(Boolean)
                  .map((item, i) => (
                    <span key={i} style={{ marginRight: "12px" }}>
                      {item}
                    </span>
                  ))}
              </div>

              {/* Summary */}
              {summary && (
                <>
                  <h2
                    style={{
                      fontSize: "16px",
                      color: "#1E3A5F",
                      borderBottom: "2px solid #1E3A5F",
                      paddingBottom: "4px",
                      margin: "18px 0 10px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Professional Summary
                  </h2>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#333",
                      marginBottom: "8px",
                    }}
                  >
                    {summary}
                  </p>
                </>
              )}

              {/* Experience */}
              {filledExperiences.length > 0 && (
                <>
                  <h2
                    style={{
                      fontSize: "16px",
                      color: "#1E3A5F",
                      borderBottom: "2px solid #1E3A5F",
                      paddingBottom: "4px",
                      margin: "18px 0 10px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Experience
                  </h2>
                  {filledExperiences.map((exp) => (
                    <div key={exp.id} style={{ marginBottom: "14px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                        }}
                      >
                        <h3 style={{ fontSize: "14px", color: "#333" }}>
                          <strong>{exp.title}</strong>
                          {exp.company ? ` — ${exp.company}` : ""}
                        </h3>
                        <span style={{ fontSize: "12px", color: "#666" }}>
                          {exp.startDate}
                          {exp.startDate && (exp.endDate || exp.current)
                            ? " – "
                            : ""}
                          {exp.current ? "Present" : exp.endDate}
                        </span>
                      </div>
                      {exp.location && (
                        <p
                          style={{
                            fontSize: "12px",
                            color: "#555",
                            marginBottom: "4px",
                          }}
                        >
                          {exp.location}
                        </p>
                      )}
                      {exp.bullets.filter((b) => b.trim()).length > 0 && (
                        <ul style={{ paddingLeft: "18px" }}>
                          {exp.bullets
                            .filter((b) => b.trim())
                            .map((b, i) => (
                              <li
                                key={i}
                                style={{
                                  fontSize: "13px",
                                  color: "#333",
                                  marginBottom: "3px",
                                }}
                              >
                                {b}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </>
              )}

              {/* Education */}
              {filledEducations.length > 0 && (
                <>
                  <h2
                    style={{
                      fontSize: "16px",
                      color: "#1E3A5F",
                      borderBottom: "2px solid #1E3A5F",
                      paddingBottom: "4px",
                      margin: "18px 0 10px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Education
                  </h2>
                  {filledEducations.map((edu) => (
                    <div key={edu.id} style={{ marginBottom: "14px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                        }}
                      >
                        <h3 style={{ fontSize: "14px", color: "#333" }}>
                          <strong>{edu.degree}</strong>
                          {edu.field ? ` in ${edu.field}` : ""}
                        </h3>
                        <span style={{ fontSize: "12px", color: "#666" }}>
                          {edu.graduationDate}
                        </span>
                      </div>
                      <p style={{ fontSize: "12px", color: "#555" }}>
                        {edu.school}
                        {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                      </p>
                    </div>
                  ))}
                </>
              )}

              {/* Skills */}
              {filledSkills.length > 0 && (
                <>
                  <h2
                    style={{
                      fontSize: "16px",
                      color: "#1E3A5F",
                      borderBottom: "2px solid #1E3A5F",
                      paddingBottom: "4px",
                      margin: "18px 0 10px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Skills
                  </h2>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {filledSkills.map((skill, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: "12px",
                          background: "#f0f4f8",
                          padding: "3px 10px",
                          borderRadius: "4px",
                          color: "#1E3A5F",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        {currentStep !== "preview" && (
          <div className="flex justify-between mt-6 pt-4 border-t border-[var(--color-border)]">
            <button
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="rf-btn-secondary text-sm disabled:opacity-40"
            >
              ← Back
            </button>
            <button onClick={goNext} className="rf-btn text-sm">
              {currentIndex === STEPS.length - 2 ? "Preview Resume" : "Next →"}
            </button>
          </div>
        )}
      </div>

      <AdUnit slot="builder-bottom" format="horizontal" />
    </div>
  );
}
