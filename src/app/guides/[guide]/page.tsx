import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { guides, getGuideBySlug } from "@/lib/data";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ guide: string }>;
}

export async function generateStaticParams() {
  return guides.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide: guideSlug } = await params;
  const guide = getGuideBySlug(guideSlug);
  if (!guide) return {};
  return {
    title: `${guide.name} (2025) | ResumeForge`,
    description: guide.description,
    alternates: {
      canonical: `https://resumeforge.site/guides/${guide.slug}`,
    },
  };
}

// Guide content by slug
const GUIDE_CONTENT: Record<
  string,
  {
    sections: { heading: string; content: string }[];
    faq: { question: string; answer: string }[];
  }
> = {
  "how-to-write-a-resume": {
    sections: [
      {
        heading: "Step 1: Choose the Right Resume Format",
        content:
          "The three main resume formats are chronological, functional, and combination. For most job seekers, the reverse-chronological format is best — it lists your most recent experience first and is preferred by 90% of recruiters and ATS systems. Use a functional format only if you're changing careers or have significant employment gaps. The combination format works well for experienced professionals who want to highlight both skills and work history.",
      },
      {
        heading: "Step 2: Add Your Contact Information",
        content:
          "Place your full name prominently at the top, followed by your email address, phone number, city/state, and LinkedIn profile URL. Optionally include a portfolio website if relevant. Use a professional email address — firstname.lastname@email.com is ideal. Avoid including your full mailing address for privacy reasons.",
      },
      {
        heading: "Step 3: Write a Compelling Professional Summary",
        content:
          "Your professional summary is a 2-4 sentence overview at the top of your resume that hooks the reader. Include your years of experience, top skills, key achievements, and what you bring to the role. Use numbers whenever possible: 'Results-driven marketing manager with 8+ years of experience driving $5M+ in annual revenue through data-driven campaigns.' This section replaces the outdated 'objective statement.'",
      },
      {
        heading: "Step 4: Detail Your Work Experience",
        content:
          "List each position with your job title, company name, location, and dates employed. Write 3-5 bullet points per position, starting each with a strong action verb. Focus on achievements over responsibilities: instead of 'Responsible for managing the sales team,' write 'Led a sales team of 12, achieving 130% of quarterly targets for 6 consecutive quarters ($4.2M in revenue).' Always quantify your impact with numbers, percentages, or dollar amounts.",
      },
      {
        heading: "Step 5: List Your Education",
        content:
          "Include your degree, institution, graduation date, and relevant honors. Recent graduates should place this section before work experience and include GPA (if 3.5+), relevant coursework, academic projects, and extracurricular leadership roles. For experienced professionals, a brief education section after work experience is sufficient.",
      },
      {
        heading: "Step 6: Add a Skills Section",
        content:
          "Create a dedicated skills section listing both hard skills (technical abilities) and soft skills (interpersonal abilities). Match your skills to the job description — ATS systems scan for specific keywords. Organize skills by category for clarity. For technical roles, include programming languages, tools, and frameworks. Aim for 8-12 skills total.",
      },
      {
        heading: "Step 7: Optimize for ATS",
        content:
          "Over 75% of resumes are first screened by Applicant Tracking Systems before a human ever sees them. To pass ATS: use standard section headings (Experience, Education, Skills), avoid tables, columns, and graphics, use common fonts (Arial, Calibri, Times New Roman), save as PDF, and include keywords from the job description naturally throughout your resume.",
      },
      {
        heading: "Step 8: Proofread and Format",
        content:
          "Use consistent formatting throughout — same font, spacing, and bullet style. Keep margins between 0.5-1 inch. Use a readable font size (10-12pt for body, 14-16pt for your name). Proofread multiple times and ask someone else to review. A single typo can disqualify your resume — 77% of hiring managers say they'd reject a candidate for spelling or grammar errors.",
      },
    ],
    faq: [
      {
        question: "How long should my resume be?",
        answer:
          "For most professionals, one page is ideal. Two pages are acceptable if you have 10+ years of relevant experience. Never exceed two pages unless you're in academia or a specific field that expects longer CVs.",
      },
      {
        question: "Should I include a photo on my resume?",
        answer:
          "In the United States and UK, do not include a photo — it can lead to unconscious bias and many ATS systems can't process them. Some European and Asian countries expect photos, so research the norms for your target market.",
      },
      {
        question: "What font should I use?",
        answer:
          "Use professional, ATS-friendly fonts like Arial, Calibri, Garamond, or Helvetica. Avoid decorative fonts. Use 10-12pt for body text and 14-16pt for your name.",
      },
    ],
  },
  "resume-format-guide": {
    sections: [
      {
        heading: "Chronological Resume Format",
        content:
          "The chronological (reverse-chronological) format lists your work experience from most recent to oldest. This is the most popular format, preferred by 90% of recruiters and most ATS systems. Best for: professionals with a consistent work history in the same field, people with progressive career growth, and anyone applying to traditional companies.",
      },
      {
        heading: "Functional Resume Format",
        content:
          "The functional format organizes your resume by skill categories rather than job history. It de-emphasizes dates and focuses on transferable abilities. Best for: career changers, people with employment gaps, those re-entering the workforce, or candidates with limited work experience. Caution: many recruiters are skeptical of functional resumes because they can hide employment gaps.",
      },
      {
        heading: "Combination Resume Format",
        content:
          "The combination format merges the best of both: a skills-based summary at the top followed by a chronological work history. Best for: experienced professionals with diverse skills, senior-level candidates, people targeting a specific role where both skills and experience matter equally.",
      },
      {
        heading: "Which Format Should You Choose?",
        content:
          "In 2025, the reverse-chronological format remains the gold standard. Use it unless you have a specific reason not to. If you're changing careers, consider a combination format. Only use the functional format as a last resort — it raises red flags for most recruiters. Whatever format you choose, ensure it's ATS-compatible by using clean formatting and standard section headings.",
      },
    ],
    faq: [
      {
        question: "Is the chronological format always best?",
        answer:
          "For 85-90% of job seekers, yes. It's the most widely accepted and ATS-friendly format. Only consider alternatives if you're changing careers, have significant gaps, or are a recent graduate with limited experience.",
      },
      {
        question: "Can I mix formats?",
        answer:
          "Yes! The combination format does exactly this. Lead with a skills section, then follow with chronological work history. This works well for experienced professionals.",
      },
    ],
  },
  "ats-resume-guide": {
    sections: [
      {
        heading: "What Is an ATS?",
        content:
          "An Applicant Tracking System (ATS) is software used by employers to manage job applications. Over 98% of Fortune 500 companies and 75% of all employers use ATS to filter resumes before a human recruiter ever sees them. The ATS scans your resume for keywords, qualifications, and formatting compliance, then ranks candidates based on match percentage.",
      },
      {
        heading: "How ATS Scoring Works",
        content:
          "When you submit your resume, the ATS parses it into structured data: contact info, work history, education, and skills. It then compares this data against the job description, looking for matching keywords, required qualifications, and years of experience. Resumes are scored and ranked — typically only the top 25% of applicants make it past the ATS to a human reviewer.",
      },
      {
        heading: "ATS-Friendly Formatting Rules",
        content:
          "Use standard section headings: Experience, Education, Skills, Summary. Avoid tables, text boxes, headers/footers, and multi-column layouts — most ATS can't parse these. Use a standard font (Arial, Calibri, Times New Roman). Save as PDF or .docx (check the job posting for preferences). Don't use images, logos, or icons for important information. Use standard bullet points (•) not custom symbols.",
      },
      {
        heading: "Keyword Optimization Strategy",
        content:
          "Read the job description carefully and identify required skills, tools, and qualifications. Include these exact keywords in your resume — don't paraphrase (if they say 'project management,' don't write 'managing projects'). Place keywords in your Skills section, Summary, and throughout your experience bullets. Include both acronyms and full terms (e.g., 'Search Engine Optimization (SEO)'). Our Keyword Optimizer tool can help identify missing keywords.",
      },
      {
        heading: "Common ATS Mistakes to Avoid",
        content:
          "Don't submit an image-based PDF (some design tools export as images). Don't use creative fonts or unusual formatting. Don't put critical info in headers or footers — many ATS skip these areas. Don't use abbreviations without spelling them out. Don't submit a generic resume — tailor it for each application. Don't use uncommon section headings like 'Where I've Been' instead of 'Experience.'",
      },
    ],
    faq: [
      {
        question: "Do all companies use ATS?",
        answer:
          "Over 98% of Fortune 500 companies and about 75% of all employers use some form of ATS. Even small companies increasingly use them. It's safest to always optimize for ATS.",
      },
      {
        question: "Should I submit PDF or Word format?",
        answer:
          "Modern ATS systems handle both PDF and .docx well. PDF preserves formatting better. Submit PDF unless the job posting specifically requests Word format.",
      },
      {
        question: "How can I test if my resume is ATS-friendly?",
        answer:
          "Use our free ATS Resume Checker tool to scan your resume and get an instant compatibility score with actionable suggestions.",
      },
    ],
  },
  "resume-skills-guide": {
    sections: [
      {
        heading: "Hard Skills vs. Soft Skills",
        content:
          "Hard skills are specific, teachable abilities like programming languages, software proficiency, and certifications. Soft skills are interpersonal qualities like communication, leadership, and problem-solving. Both are essential — ATS systems primarily scan for hard skills, while recruiters evaluate soft skills during interviews. Include a mix of both on your resume, but prioritize hard skills in your Skills section.",
      },
      {
        heading: "How to Choose the Right Skills",
        content:
          "Start with the job description: highlight every skill mentioned and prioritize required skills over preferred ones. Cross-reference with your actual abilities — never list skills you can't demonstrate. Add industry-standard tools and technologies even if not explicitly listed. Aim for 8-12 skills that are a strong match for the role.",
      },
      {
        heading: "How to List Skills on Your Resume",
        content:
          "Create a dedicated Skills section near the top of your resume (after your summary). Group skills by category for readability: 'Programming: Python, JavaScript, SQL' or 'Design Tools: Figma, Adobe Photoshop, Sketch.' Also weave skills into your experience bullet points to show them in context: 'Developed a Python automation script that reduced data processing time by 60%.'",
      },
      {
        heading: "Top Skills by Industry (2025)",
        content:
          "Technology: Python, JavaScript, cloud computing, machine learning, agile. Healthcare: patient care, EHR systems, HIPAA compliance. Finance: financial modeling, Excel, data analysis, regulatory compliance. Marketing: SEO, Google Analytics, content strategy, marketing automation. Generic high-demand skills across all industries: data analysis, project management, communication, problem-solving, adaptability.",
      },
    ],
    faq: [
      {
        question: "How many skills should I list?",
        answer:
          "8-12 skills is the sweet spot. Too few looks inexperienced, too many looks unfocused. Quality over quantity — every skill should be relevant to the target role.",
      },
      {
        question: "Should I rate my skill levels?",
        answer:
          "Avoid skill bars or ratings (e.g., 4/5 stars). They're subjective, ATS can't parse them, and recruiters find them unhelpful. Simply list the skills you're proficient in.",
      },
    ],
  },
  "resume-summary-examples": {
    sections: [
      {
        heading: "What Is a Resume Summary?",
        content:
          "A resume summary (also called a professional summary) is a 2-4 sentence overview at the top of your resume that highlights your most relevant qualifications. It replaces the outdated 'objective statement' and serves as your elevator pitch to hiring managers. A strong summary includes: years of experience, key skills, notable achievements, and what you bring to the role.",
      },
      {
        heading: "Resume Summary Formula",
        content:
          "Follow this proven formula: [Adjective] [Job Title] with [X+ years] of experience in [key area]. [Skill/expertise highlight]. [Top quantified achievement]. Example: 'Results-driven marketing manager with 8+ years of experience in digital marketing and brand strategy. Expert in SEO, paid media, and marketing automation. Increased organic traffic by 200% and generated $5M in pipeline through integrated campaigns.'",
      },
      {
        heading: "Examples by Experience Level",
        content:
          "Entry-level: 'Motivated recent graduate with a B.S. in Computer Science and internship experience at two SaaS companies. Proficient in React, Python, and SQL with a passion for building user-centric products.' Mid-career: 'Senior project manager with 7+ years leading cross-functional teams to deliver $10M+ projects on time. PMP certified with expertise in Agile and Waterfall methodologies.' Executive: 'C-suite technology executive with 15+ years transforming digital operations for Fortune 500 companies. Track record of driving $100M+ in revenue growth through strategic innovation and team building.'",
      },
      {
        heading: "Common Mistakes to Avoid",
        content:
          "Don't use generic phrases like 'hard worker' or 'team player' without context. Don't use first person ('I am a...'). Don't make it too long — 3-4 lines maximum. Don't repeat what's already in your experience section. Don't use an objective statement ('Seeking a position where...') — it's outdated. Every sentence should add unique, valuable information.",
      },
    ],
    faq: [
      {
        question: "Do I need a resume summary?",
        answer:
          "Yes, in 2025, a professional summary is expected on most resumes. It gives recruiters a quick overview and can improve your ATS ranking by including key terms upfront.",
      },
      {
        question: "How long should a resume summary be?",
        answer:
          "Aim for 2-4 sentences or 50-100 words. It should be concise enough to read in 10 seconds but substantial enough to convey your value proposition.",
      },
    ],
  },
  "action-verbs": {
    sections: [
      {
        heading: "Why Action Verbs Matter",
        content:
          "Starting each bullet point with a strong action verb transforms passive descriptions into powerful achievement statements. 'Responsible for managing the team' becomes 'Led a cross-functional team of 12 engineers.' Action verbs make your resume more dynamic, readable, and impactful — and they help ATS systems identify your competencies.",
      },
      {
        heading: "Leadership & Management Verbs",
        content:
          "Led, Directed, Managed, Supervised, Coordinated, Oversaw, Mentored, Guided, Spearheaded, Championed, Orchestrated, Delegated, Facilitated, Mobilized, Recruited, Trained, Cultivated, Empowered, Strengthened, Transformed.",
      },
      {
        heading: "Achievement & Results Verbs",
        content:
          "Achieved, Exceeded, Surpassed, Delivered, Accomplished, Attained, Earned, Won, Generated, Produced, Maximized, Outperformed, Boosted, Accelerated, Doubled, Tripled, Improved, Increased, Enhanced, Advanced.",
      },
      {
        heading: "Technical & Analytical Verbs",
        content:
          "Developed, Built, Designed, Engineered, Programmed, Automated, Integrated, Deployed, Configured, Debugged, Analyzed, Evaluated, Assessed, Investigated, Diagnosed, Calculated, Modeled, Forecasted, Optimized, Streamlined.",
      },
      {
        heading: "Communication & Collaboration Verbs",
        content:
          "Presented, Communicated, Collaborated, Negotiated, Persuaded, Influenced, Advocated, Articulated, Documented, Published, Authored, Briefed, Corresponded, Conveyed, Mediated, Liaised, Translated, Unified, Engaged, Promoted.",
      },
      {
        heading: "Creative & Innovation Verbs",
        content:
          "Created, Designed, Conceptualized, Innovated, Pioneered, Ideated, Crafted, Invented, Devised, Formulated, Launched, Introduced, Revamped, Reimagined, Modernized, Rebranded, Curated, Illustrated, Composed, Produced.",
      },
    ],
    faq: [
      {
        question: "Should I use the same verb more than once?",
        answer:
          "Try to vary your action verbs throughout your resume. Repeating the same verb (e.g., 'Managed' for every bullet) looks monotonous. Use synonyms to keep your resume dynamic: Led, Directed, Oversaw, Coordinated.",
      },
      {
        question: "Should I use past or present tense?",
        answer:
          "Use present tense for your current job ('Lead,' 'Manage,' 'Develop') and past tense for all previous positions ('Led,' 'Managed,' 'Developed').",
      },
    ],
  },
  "resume-vs-cv": {
    sections: [
      {
        heading: "What Is a Resume?",
        content:
          "A resume is a concise 1-2 page document summarizing your most relevant work experience, skills, and education for a specific job. It's tailored for each application and focuses on achievements and impact. Resumes are the standard for job applications in the United States, Canada, and most private-sector roles worldwide.",
      },
      {
        heading: "What Is a CV (Curriculum Vitae)?",
        content:
          "A CV is a comprehensive document listing your complete academic and professional history — with no page limit. It includes publications, research, presentations, grants, awards, and academic appointments. CVs are used for academic positions, research roles, medical positions, and as the standard job application document in many European, Middle Eastern, and Asian countries.",
      },
      {
        heading: "Key Differences",
        content:
          "Length: Resume = 1-2 pages; CV = no limit (often 3-10+ pages). Content: Resume = tailored highlights; CV = complete history. Purpose: Resume = business/industry jobs; CV = academic/research/international. Customization: Resume = customized per application; CV = comprehensive and relatively static. Photos: Resume = never (US/UK); CV = sometimes expected (EU/Asia).",
      },
      {
        heading: "When to Use Each",
        content:
          "Use a resume for corporate jobs, startups, government positions (US/Canada), and any role where the posting says 'submit your resume.' Use a CV for academic faculty positions, research roles, medical/clinical positions, applications in Europe/Asia/Middle East, and grants or fellowship applications. When in doubt, check the job posting — it will specify which document they want.",
      },
    ],
    faq: [
      {
        question: "Can I use a CV instead of a resume?",
        answer:
          "In the US and Canada, submitting a CV for a non-academic role may actually hurt your application — it can appear unfocused. Always follow the employer's request.",
      },
      {
        question: "Do I need both a resume and a CV?",
        answer:
          "Only if you apply to both industry and academic positions. Most professionals only need a resume. Academics may need both if they also apply to industry roles.",
      },
    ],
  },
  "employment-gaps": {
    sections: [
      {
        heading: "Employment Gaps Are More Common Than You Think",
        content:
          "Career gaps are increasingly common and less stigmatized than ever. Studies show that 60% of workers have experienced an employment gap at some point. Common reasons include layoffs, health issues, family caregiving, education, travel, starting a business, or simply taking time to find the right role. The key is how you address the gap, not the gap itself.",
      },
      {
        heading: "How to Handle Gaps on Your Resume",
        content:
          "Be honest — never fabricate dates or experience. Use years instead of months to minimize small gaps (e.g., '2021-2023' instead of 'Jan 2021 - March 2023'). If the gap was productive, list it: 'Sabbatical — Completed Google Data Analytics Certificate and volunteered at local nonprofit.' For longer gaps, address them briefly in your cover letter or summary, then pivot to your qualifications.",
      },
      {
        heading: "Turning Gaps into Strengths",
        content:
          "Freelance or consulting work counts as experience — even small projects. Online courses, certifications, and bootcamps show initiative. Volunteer work demonstrates continued engagement. Caregiving shows organizational skills, patience, and multitasking. Traveling internationally can be framed as cultural competency and adaptability. Whatever you did, find the transferable skills.",
      },
      {
        heading: "What to Say in Interviews",
        content:
          "Keep it brief and positive: 'I took time off to care for a family member, and during that time I also completed a professional certificate in [field].' Never badmouth a previous employer or over-explain. Practice your explanation until it feels natural. Then redirect to your qualifications: 'I'm excited to bring my updated skills and fresh perspective to this role.'",
      },
    ],
    faq: [
      {
        question: "Should I explain my employment gap on my resume?",
        answer:
          "For gaps over 6 months, it's helpful to include a brief note. For shorter gaps, using years-only dates may be sufficient. You can address longer gaps in your cover letter.",
      },
      {
        question: "Will an employment gap disqualify me?",
        answer:
          "Rarely, especially post-2020. Most recruiters understand that gaps happen. Focus on what you learned or accomplished during the gap and how your skills match the role.",
      },
    ],
  },
  "career-change-resume": {
    sections: [
      {
        heading: "Why Career Changes Are Increasingly Common",
        content:
          "The average person changes careers 5-7 times in their lifetime. Career changes are driven by many factors: seeking more fulfillment, better compensation, industry shifts, or pursuing a passion. The good news? Many skills are transferable, and employers increasingly value diverse backgrounds and fresh perspectives.",
      },
      {
        heading: "Use a Combination Format",
        content:
          "For career changers, the combination resume format works best. Lead with a strong professional summary that frames your transition narrative, followed by a 'Relevant Skills' section highlighting transferable abilities. Then include your work history in chronological order, emphasizing achievements that translate to your new field.",
      },
      {
        heading: "Identify and Highlight Transferable Skills",
        content:
          "Make a list of skills from your current career that apply to your target role. Project management, data analysis, communication, leadership, problem-solving, customer relations — these skills transfer across industries. Reframe your experience using the language of your target industry. If you managed marketing budgets, that's financial management. If you trained new employees, that's curriculum development.",
      },
      {
        heading: "Bridge the Gap with Education and Projects",
        content:
          "Complete relevant certifications, online courses, or bootcamps to demonstrate commitment to your new field. Take on freelance projects, volunteer work, or personal projects that build a portfolio. Even a few months of targeted learning can bridge the credibility gap. Include these prominently on your resume — they show initiative and reduce perceived risk for the employer.",
      },
    ],
    faq: [
      {
        question: "Should I hide my previous career?",
        answer:
          "No! Your diverse background is an asset. Frame it as bringing a unique perspective and transferable skills. Employers value professionals who can think across disciplines.",
      },
      {
        question: "Do I need to start at entry level?",
        answer:
          "Not necessarily. If you have substantial professional experience and transferable skills, target mid-level roles. Highlight your relevant skills and any new credentials you've earned.",
      },
    ],
  },
  "how-to-write-a-cover-letter": {
    sections: [
      {
        heading: "Do You Still Need a Cover Letter?",
        content:
          "Yes! Despite rumors of their demise, 83% of hiring managers say cover letters are important in their decision-making. A cover letter lets you tell your story beyond the resume bullet points, explain why you're interested in this specific company, and address any potential concerns (career gaps, relocation, career change). Always include one unless the posting explicitly says not to.",
      },
      {
        heading: "Cover Letter Structure",
        content:
          "A strong cover letter follows this structure: Header (your contact info), Date, Recipient info, Greeting (Dear [Name] or Dear Hiring Manager), Opening paragraph (hook + position you're applying for + how you found it), 1-2 body paragraphs (your relevant experience and achievements), Closing paragraph (enthusiasm + call to action), Sign-off (Sincerely + your name). Keep it to one page — 250-400 words is ideal.",
      },
      {
        heading: "Writing a Strong Opening",
        content:
          "Your first sentence should grab attention. Avoid generic openings like 'I am writing to apply for...' Instead try: 'When I led my team to a 200% increase in organic traffic at [Company], I developed the exact digital marketing skills your [Job Title] role requires.' Connect your biggest relevant achievement directly to the position.",
      },
      {
        heading: "Customizing for Each Job",
        content:
          "Never send a generic cover letter. Research the company, reference their mission or recent news, and explain specifically why you want to work there. Mirror keywords from the job description. Address the hiring manager by name when possible (check LinkedIn or the company website). This level of personalization dramatically increases your chances.",
      },
      {
        heading: "Common Mistakes to Avoid",
        content:
          "Don't simply repeat your resume — tell the story behind the bullets. Don't make it all about you — explain what you can do for the company. Don't use clichés like 'I am a hard worker' or 'I think outside the box.' Don't write more than one page. Don't forget to proofread. Don't use a generic greeting when the hiring manager's name is findable. Don't start every sentence with 'I.'",
      },
    ],
    faq: [
      {
        question: "How long should a cover letter be?",
        answer:
          "250-400 words, fitting neatly on one page. Concise and impactful is always better than long and rambling.",
      },
      {
        question: "Should I address salary expectations in a cover letter?",
        answer:
          "Only if the job posting specifically asks for salary requirements. Otherwise, save that discussion for the interview stage.",
      },
    ],
  },
};

export default async function GuidePage({ params }: Props) {
  const { guide: guideSlug } = await params;
  const guide = getGuideBySlug(guideSlug);
  if (!guide) notFound();

  const content = GUIDE_CONTENT[guide.slug];
  const faq = content?.faq || [];

  const relatedItems = guides
    .filter((g) => g.slug !== guideSlug)
    .slice(0, 5)
    .map((g) => ({
      name: g.name,
      href: `/guides/${g.slug}`,
      description: g.description,
    }));

  return (
    <PageLayout
      title={guide.name}
      description={guide.description}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Guides", href: "/guides" },
        { name: guide.name },
      ]}
      faq={faq}
      relatedItems={relatedItems}
      relatedTitle="More Guides"
    >
      {/* CTA */}
      <div className="bg-[var(--color-primary)]/5 rounded-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--color-text)]">
          Ready to put this advice into action?
        </p>
        <Link href="/resume-builder" className="rf-btn text-sm">
          Build My Resume — Free
        </Link>
      </div>

      {/* Guide content */}
      {content ? (
        <div className="space-y-6">
          {content.sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-lg font-bold text-[var(--color-primary)] mb-2">
                {section.heading}
              </h2>
              <p className="text-[var(--color-text-light)] text-sm leading-relaxed">
                {section.content}
              </p>
            </section>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-[var(--color-text-light)]">
            Detailed guide content coming soon. In the meantime, check out our{" "}
            <Link
              href="/resume-builder"
              className="text-[var(--color-secondary)] underline"
            >
              Resume Builder
            </Link>{" "}
            to get started.
          </p>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-8 p-6 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] rounded-lg text-white text-center">
        <h3 className="text-lg font-bold mb-2">Ready to Build Your Resume?</h3>
        <p className="text-white/80 text-sm mb-4">
          Use our free resume builder with ATS-optimized templates. No sign-up
          required.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/resume-builder"
            className="bg-[var(--color-accent)] text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[var(--color-accent-light)] transition-colors text-sm"
          >
            Build My Resume
          </Link>
          <Link
            href="/resume-templates"
            className="bg-white/10 border border-white/30 font-semibold px-6 py-2.5 rounded-lg hover:bg-white/20 transition-colors text-sm"
          >
            Browse Templates
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
