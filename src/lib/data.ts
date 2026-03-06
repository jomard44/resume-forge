// ─── Types ──────────────────────────────────────────────────────────────────

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface ResumeTemplate {
  name: string;
  slug: string;
  description: string;
  category: string;
  categorySlug: string;
  style: string;
  accentColor: string;
  icon: string;
}

export interface ResumeExample {
  name: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  icon: string;
  summaryExample: string;
  keySkills: string[];
  experienceHighlights: string[];
}

export interface Tool {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface Guide {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

// ─── Template Categories ────────────────────────────────────────────────────

export const templateCategories: Category[] = [
  {
    name: "Professional Templates",
    slug: "professional",
    description:
      "Clean, corporate resume templates perfect for traditional industries and Fortune 500 applications.",
    icon: "💼",
  },
  {
    name: "Modern Templates",
    slug: "modern",
    description:
      "Contemporary resume designs with subtle accents, ideal for tech, startups, and forward-thinking companies.",
    icon: "✨",
  },
  {
    name: "Creative Templates",
    slug: "creative",
    description:
      "Bold, eye-catching resume templates for designers, marketers, and creative professionals.",
    icon: "🎨",
  },
  {
    name: "Simple Templates",
    slug: "simple",
    description:
      "Minimalist resume templates that let your content speak for itself. Clean and distraction-free.",
    icon: "📄",
  },
  {
    name: "ATS-Friendly Templates",
    slug: "ats-friendly",
    description:
      "Resume templates optimized to pass Applicant Tracking Systems with flying colors.",
    icon: "🤖",
  },
];

// ─── Example Categories ─────────────────────────────────────────────────────

export const exampleCategories: Category[] = [
  {
    name: "Technology",
    slug: "technology",
    description:
      "Resume examples for software engineers, data scientists, product managers, and other tech roles.",
    icon: "💻",
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    description:
      "Resume examples for nurses, medical assistants, pharmacists, and healthcare professionals.",
    icon: "🏥",
  },
  {
    name: "Business & Finance",
    slug: "business-finance",
    description:
      "Resume examples for accountants, financial analysts, project managers, and business professionals.",
    icon: "📊",
  },
  {
    name: "Education",
    slug: "education",
    description:
      "Resume examples for teachers, professors, tutors, and education administrators.",
    icon: "📚",
  },
  {
    name: "Creative & Marketing",
    slug: "creative-marketing",
    description:
      "Resume examples for graphic designers, social media managers, copywriters, and marketing roles.",
    icon: "🎯",
  },
  {
    name: "Entry Level",
    slug: "entry-level",
    description:
      "Resume examples for recent graduates, career changers, and those with limited experience.",
    icon: "🚀",
  },
];

// ─── Resume Templates ───────────────────────────────────────────────────────

export const resumeTemplates: ResumeTemplate[] = [
  // Professional
  {
    name: "Executive Classic",
    slug: "executive-classic",
    description:
      "A timeless, traditional resume template with clean lines and a professional header. Perfect for senior professionals and executive positions.",
    category: "Professional Templates",
    categorySlug: "professional",
    style: "Traditional serif fonts with conservative layout",
    accentColor: "#1E3A5F",
    icon: "💼",
  },
  {
    name: "Corporate Edge",
    slug: "corporate-edge",
    description:
      "A polished corporate resume with structured sections, subtle dividers, and a balanced layout ideal for banking, consulting, and law.",
    category: "Professional Templates",
    categorySlug: "professional",
    style: "Clean sans-serif with structured sections",
    accentColor: "#2C3E50",
    icon: "🏢",
  },
  {
    name: "Business Pro",
    slug: "business-pro",
    description:
      "A professional resume template with a touch of color in the header. Great for mid-career professionals across all industries.",
    category: "Professional Templates",
    categorySlug: "professional",
    style: "Bold header with clean body sections",
    accentColor: "#34495E",
    icon: "📋",
  },
  // Modern
  {
    name: "Tech Forward",
    slug: "tech-forward",
    description:
      "A modern two-column resume template designed for tech professionals. Features a skills sidebar and clean typography.",
    category: "Modern Templates",
    categorySlug: "modern",
    style: "Two-column layout with skills sidebar",
    accentColor: "#2563EB",
    icon: "💻",
  },
  {
    name: "Minimalist Modern",
    slug: "minimalist-modern",
    description:
      "A sleek, minimalist resume template with generous whitespace and modern typography. Less is more.",
    category: "Modern Templates",
    categorySlug: "modern",
    style: "Minimal design with strategic whitespace",
    accentColor: "#4F46E5",
    icon: "✨",
  },
  {
    name: "Clean Slate",
    slug: "clean-slate",
    description:
      "A fresh modern design with subtle accent colors, clean section dividers, and a contemporary feel.",
    category: "Modern Templates",
    categorySlug: "modern",
    style: "Clean design with accent color highlights",
    accentColor: "#059669",
    icon: "🌿",
  },
  // Creative
  {
    name: "Bold Impact",
    slug: "bold-impact",
    description:
      "A bold, creative resume template with a colored sidebar and eye-catching design. Stand out from the crowd.",
    category: "Creative Templates",
    categorySlug: "creative",
    style: "Full-color sidebar with bold typography",
    accentColor: "#EC4899",
    icon: "🎨",
  },
  {
    name: "Creative Flair",
    slug: "creative-flair",
    description:
      "An artistic resume template with unique section layouts, icon-based skills, and a creative header design.",
    category: "Creative Templates",
    categorySlug: "creative",
    style: "Unique layout with icon elements",
    accentColor: "#8B5CF6",
    icon: "🌟",
  },
  {
    name: "Design Studio",
    slug: "design-studio",
    description:
      "A designer-focused resume template with portfolio-ready layout, modern typography, and creative spacing.",
    category: "Creative Templates",
    categorySlug: "creative",
    style: "Portfolio-ready with modern typography",
    accentColor: "#F59E0B",
    icon: "🖌️",
  },
  // Simple
  {
    name: "Plain & Simple",
    slug: "plain-simple",
    description:
      "A clean, no-frills resume template that focuses entirely on content. Perfect for any job application.",
    category: "Simple Templates",
    categorySlug: "simple",
    style: "Text-focused with minimal formatting",
    accentColor: "#374151",
    icon: "📄",
  },
  {
    name: "Classic Basic",
    slug: "classic-basic",
    description:
      "A traditional single-column resume template with classic formatting. Simple, clean, and universally accepted.",
    category: "Simple Templates",
    categorySlug: "simple",
    style: "Single column, classic formatting",
    accentColor: "#4B5563",
    icon: "📝",
  },
  {
    name: "Easy Read",
    slug: "easy-read",
    description:
      "An accessibility-focused resume template with large fonts, generous spacing, and high contrast for easy reading.",
    category: "Simple Templates",
    categorySlug: "simple",
    style: "Large fonts with generous spacing",
    accentColor: "#1F2937",
    icon: "👁️",
  },
  // ATS-Friendly
  {
    name: "ATS Optimized",
    slug: "ats-optimized",
    description:
      "Built specifically to pass Applicant Tracking Systems. Uses standard headings, simple formatting, and no graphics.",
    category: "ATS-Friendly Templates",
    categorySlug: "ats-friendly",
    style: "ATS-safe formatting with standard headings",
    accentColor: "#059669",
    icon: "✅",
  },
  {
    name: "Scanner Ready",
    slug: "scanner-ready",
    description:
      "A resume template engineered for ATS compatibility. Uses parseable fonts, standard section labels, and clean structure.",
    category: "ATS-Friendly Templates",
    categorySlug: "ats-friendly",
    style: "Parseable structure with standard labels",
    accentColor: "#0284C7",
    icon: "🔍",
  },
  {
    name: "Keyword Focused",
    slug: "keyword-focused",
    description:
      "An ATS-friendly template that emphasizes skills and keywords. Designed to match job description algorithms.",
    category: "ATS-Friendly Templates",
    categorySlug: "ats-friendly",
    style: "Skills-first layout for keyword matching",
    accentColor: "#7C3AED",
    icon: "🎯",
  },
];

// ─── Resume Examples ────────────────────────────────────────────────────────

export const resumeExamples: ResumeExample[] = [
  // Technology
  {
    name: "Software Engineer Resume",
    slug: "software-engineer",
    title: "Software Engineer",
    description:
      "A complete software engineer resume example with technical skills, project highlights, and impactful bullet points.",
    category: "Technology",
    categorySlug: "technology",
    icon: "💻",
    summaryExample:
      "Results-driven software engineer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, TypeScript, and cloud infrastructure. Led development of a microservices architecture serving 2M+ daily users.",
    keySkills: [
      "JavaScript/TypeScript",
      "React",
      "Node.js",
      "Python",
      "AWS",
      "Docker",
      "PostgreSQL",
      "Git",
      "CI/CD",
      "Agile/Scrum",
    ],
    experienceHighlights: [
      "Designed and implemented a real-time data pipeline processing 500K+ events/day, reducing latency by 40%",
      "Led migration from monolithic architecture to microservices, improving deployment frequency by 300%",
      "Mentored 4 junior developers and established code review best practices adopted team-wide",
      "Reduced API response times by 60% through database query optimization and caching strategies",
    ],
  },
  {
    name: "Data Analyst Resume",
    slug: "data-analyst",
    title: "Data Analyst",
    description:
      "A data analyst resume example showcasing analytical skills, data visualization expertise, and business impact.",
    category: "Technology",
    categorySlug: "technology",
    icon: "📊",
    summaryExample:
      "Detail-oriented data analyst with 4+ years of experience transforming complex datasets into actionable insights. Expert in SQL, Python, Tableau, and statistical analysis. Delivered $2.5M in cost savings through data-driven recommendations.",
    keySkills: [
      "SQL",
      "Python",
      "Tableau",
      "Excel",
      "R",
      "Power BI",
      "Statistical Analysis",
      "Data Visualization",
      "ETL",
      "A/B Testing",
    ],
    experienceHighlights: [
      "Built automated reporting dashboards in Tableau used by 50+ stakeholders across 5 departments",
      "Conducted A/B testing analysis for e-commerce features, increasing conversion rates by 15%",
      "Developed predictive models reducing customer churn by 22%, saving $1.2M annually",
      "Created ETL pipelines processing 10M+ records daily for the company data warehouse",
    ],
  },
  {
    name: "Product Manager Resume",
    slug: "product-manager",
    title: "Product Manager",
    description:
      "A product manager resume example highlighting strategic thinking, cross-functional leadership, and product metrics.",
    category: "Technology",
    categorySlug: "technology",
    icon: "🚀",
    summaryExample:
      "Strategic product manager with 6+ years leading B2B SaaS products from ideation to launch. Skilled in user research, data-driven decision making, and Agile methodologies. Grew product revenue by 150% in 18 months.",
    keySkills: [
      "Product Strategy",
      "Roadmap Planning",
      "User Research",
      "Agile/Scrum",
      "Data Analysis",
      "A/B Testing",
      "Jira",
      "Figma",
      "SQL",
      "Stakeholder Management",
    ],
    experienceHighlights: [
      "Launched 3 major product features driving $4M in new ARR within first year",
      "Conducted 200+ user interviews to identify pain points, leading to 35% improvement in NPS",
      "Defined product roadmap for a 15-person engineering team, delivering 95% of quarterly OKRs",
      "Reduced onboarding time by 40% through UX redesign based on funnel analysis",
    ],
  },
  {
    name: "UX Designer Resume",
    slug: "ux-designer",
    title: "UX Designer",
    description:
      "A UX designer resume example featuring design process expertise, portfolio highlights, and measurable user impact.",
    category: "Technology",
    categorySlug: "technology",
    icon: "🎨",
    summaryExample:
      "Creative UX designer with 5+ years crafting intuitive digital experiences for web and mobile. Expert in user research, wireframing, prototyping, and design systems. Increased user engagement by 45% through research-driven redesigns.",
    keySkills: [
      "Figma",
      "Sketch",
      "Adobe Creative Suite",
      "Prototyping",
      "User Research",
      "Wireframing",
      "Design Systems",
      "Usability Testing",
      "HTML/CSS",
      "Accessibility",
    ],
    experienceHighlights: [
      "Redesigned checkout flow reducing cart abandonment by 28% and increasing revenue by $1.8M/year",
      "Built and maintained a design system with 200+ components used across 5 product teams",
      "Conducted 150+ usability tests to validate design decisions, improving task completion rates by 35%",
      "Led design for a mobile app achieving 4.8-star rating with 50K+ downloads in first month",
    ],
  },
  {
    name: "DevOps Engineer Resume",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    description:
      "A DevOps engineer resume example demonstrating infrastructure automation, CI/CD expertise, and system reliability.",
    category: "Technology",
    categorySlug: "technology",
    icon: "⚙️",
    summaryExample:
      "DevOps engineer with 4+ years automating infrastructure and streamlining CI/CD pipelines. Expert in AWS, Terraform, Docker, and Kubernetes. Achieved 99.99% uptime for production services serving 5M+ users.",
    keySkills: [
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GitHub Actions",
      "Linux",
      "Python",
      "Monitoring",
      "Security",
    ],
    experienceHighlights: [
      "Designed and deployed Kubernetes clusters handling 10K+ requests per second with auto-scaling",
      "Automated infrastructure provisioning with Terraform, reducing deployment time from 2 hours to 15 minutes",
      "Implemented CI/CD pipelines reducing release cycle from 2 weeks to daily deployments",
      "Reduced cloud infrastructure costs by 35% through right-sizing and reserved instance optimization",
    ],
  },
  // Healthcare
  {
    name: "Registered Nurse Resume",
    slug: "registered-nurse",
    title: "Registered Nurse",
    description:
      "A registered nurse resume example showcasing clinical skills, patient care experience, and certifications.",
    category: "Healthcare",
    categorySlug: "healthcare",
    icon: "🏥",
    summaryExample:
      "Compassionate registered nurse (BSN, RN) with 6+ years of experience in acute care and emergency medicine. Skilled in patient assessment, medication administration, and interdisciplinary collaboration. ACLS and PALS certified.",
    keySkills: [
      "Patient Assessment",
      "Medication Administration",
      "IV Therapy",
      "Electronic Health Records",
      "BLS/ACLS/PALS",
      "Wound Care",
      "Patient Education",
      "Vital Signs Monitoring",
      "Care Planning",
      "Team Collaboration",
    ],
    experienceHighlights: [
      "Provided direct care to 6–8 patients per shift in a 40-bed acute care unit with 98% patient satisfaction",
      "Trained and mentored 12 new graduate nurses during their first year of clinical practice",
      "Implemented a fall prevention protocol reducing patient falls by 45% over 6 months",
      "Collaborated with interdisciplinary team to develop care plans for complex medical cases",
    ],
  },
  {
    name: "Medical Assistant Resume",
    slug: "medical-assistant",
    title: "Medical Assistant",
    description:
      "A medical assistant resume example highlighting clinical and administrative skills in healthcare settings.",
    category: "Healthcare",
    categorySlug: "healthcare",
    icon: "💊",
    summaryExample:
      "Certified Medical Assistant (CMA) with 3+ years of experience supporting physicians in busy outpatient clinics. Skilled in patient intake, vitals, phlebotomy, and EHR management. Bilingual English/Spanish.",
    keySkills: [
      "Patient Intake",
      "Vital Signs",
      "Phlebotomy",
      "EHR/EMR",
      "Medical Terminology",
      "Scheduling",
      "Insurance Verification",
      "Injections",
      "HIPAA Compliance",
      "Bilingual",
    ],
    experienceHighlights: [
      "Managed patient intake for 30+ patients daily in a family medicine clinic",
      "Performed phlebotomy and specimen collection with 99% first-attempt success rate",
      "Streamlined appointment scheduling process, reducing patient wait times by 20 minutes",
      "Maintained accurate EHR records for 5,000+ patient files with zero compliance issues",
    ],
  },
  // Business & Finance
  {
    name: "Accountant Resume",
    slug: "accountant",
    title: "Accountant",
    description:
      "An accountant resume example demonstrating financial reporting, compliance expertise, and attention to detail.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "📋",
    summaryExample:
      "CPA-certified accountant with 5+ years of experience in financial reporting, tax preparation, and audit support. Proficient in QuickBooks, SAP, and advanced Excel. Managed month-end close for a $50M revenue subsidiary.",
    keySkills: [
      "Financial Reporting",
      "Tax Preparation",
      "GAAP Compliance",
      "QuickBooks",
      "SAP",
      "Excel",
      "Accounts Payable/Receivable",
      "Bank Reconciliation",
      "Budgeting",
      "Audit Support",
    ],
    experienceHighlights: [
      "Prepared and filed federal and state tax returns for 150+ clients with zero penalties",
      "Managed month-end close process for a $50M revenue business unit, meeting every deadline",
      "Identified $300K in tax savings through strategic deduction analysis and credits research",
      "Automated accounts payable workflows using Excel VBA, reducing processing time by 50%",
    ],
  },
  {
    name: "Project Manager Resume",
    slug: "project-manager",
    title: "Project Manager",
    description:
      "A project manager resume example showcasing leadership, stakeholder management, and on-time delivery.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "📊",
    summaryExample:
      "PMP-certified project manager with 7+ years leading cross-functional teams to deliver complex projects on time and within budget. Expert in Agile and Waterfall methodologies with a track record of managing $5M+ budgets.",
    keySkills: [
      "Project Planning",
      "Agile/Scrum",
      "Waterfall",
      "Risk Management",
      "Budget Management",
      "Stakeholder Communication",
      "Jira",
      "MS Project",
      "Resource Allocation",
      "PMP Certified",
    ],
    experienceHighlights: [
      "Delivered 15+ projects worth $20M total on time and under budget over 3 years",
      "Managed cross-functional teams of 20+ members across 4 countries and 3 time zones",
      "Implemented Agile methodology across the PMO, improving project delivery speed by 40%",
      "Reduced project risk incidents by 60% through proactive risk identification and mitigation plans",
    ],
  },
  {
    name: "Financial Analyst Resume",
    slug: "financial-analyst",
    title: "Financial Analyst",
    description:
      "A financial analyst resume example highlighting financial modeling, forecasting, and analytical skills.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "💰",
    summaryExample:
      "Results-driven financial analyst with 4+ years in corporate FP&A. Expert in financial modeling, variance analysis, and strategic forecasting. Built models that informed $100M+ investment decisions.",
    keySkills: [
      "Financial Modeling",
      "Excel/VBA",
      "SQL",
      "Variance Analysis",
      "Forecasting",
      "Budgeting",
      "Bloomberg Terminal",
      "SAP",
      "Power BI",
      "Presentation Skills",
    ],
    experienceHighlights: [
      "Built financial models for $100M+ capital allocation decisions approved by C-suite",
      "Produced monthly variance analysis reports identifying $2M in cost reduction opportunities",
      "Automated reporting workflows in Excel/VBA, saving 20 hours per month for the FP&A team",
      "Developed 3-year revenue forecasting model with 95% accuracy within ±5% of actuals",
    ],
  },
  // Education
  {
    name: "Teacher Resume",
    slug: "teacher",
    title: "Teacher",
    description:
      "A teacher resume example demonstrating classroom management, curriculum development, and student outcomes.",
    category: "Education",
    categorySlug: "education",
    icon: "📚",
    summaryExample:
      "Dedicated high school English teacher with 8+ years of experience fostering student engagement and academic growth. Skilled in differentiated instruction, curriculum design, and technology integration. Increased AP pass rates by 25%.",
    keySkills: [
      "Curriculum Development",
      "Differentiated Instruction",
      "Classroom Management",
      "Student Assessment",
      "Google Classroom",
      "IEP Collaboration",
      "Parent Communication",
      "Lesson Planning",
      "Technology Integration",
      "Mentoring",
    ],
    experienceHighlights: [
      "Increased AP English Literature pass rate from 62% to 87% over 3 years through targeted instruction",
      "Developed and implemented a new creative writing curriculum adopted by the entire English department",
      "Mentored 5 student teachers through their practicum placements with 100% completion rate",
      "Integrated technology tools (Google Classroom, Kahoot, Padlet) increasing student engagement by 30%",
    ],
  },
  // Creative & Marketing
  {
    name: "Marketing Manager Resume",
    slug: "marketing-manager",
    title: "Marketing Manager",
    description:
      "A marketing manager resume example highlighting campaign performance, team leadership, and ROI metrics.",
    category: "Creative & Marketing",
    categorySlug: "creative-marketing",
    icon: "📣",
    summaryExample:
      "Data-driven marketing manager with 6+ years leading multi-channel campaigns that drive growth. Expert in digital marketing, content strategy, and marketing automation. Generated $8M in pipeline through integrated campaigns.",
    keySkills: [
      "Digital Marketing",
      "Content Strategy",
      "SEO/SEM",
      "Marketing Automation",
      "Google Analytics",
      "HubSpot",
      "Social Media",
      "Email Marketing",
      "Brand Management",
      "Team Leadership",
    ],
    experienceHighlights: [
      "Managed $2M annual marketing budget across paid, organic, and event channels with 300% ROI",
      "Led a team of 8 marketers and 3 agencies to execute 50+ campaigns per quarter",
      "Grew organic traffic by 200% in 12 months through SEO strategy and content marketing",
      "Implemented HubSpot marketing automation reducing lead response time from 24 hours to 5 minutes",
    ],
  },
  {
    name: "Graphic Designer Resume",
    slug: "graphic-designer",
    title: "Graphic Designer",
    description:
      "A graphic designer resume example showcasing creative skills, brand work, and design tool expertise.",
    category: "Creative & Marketing",
    categorySlug: "creative-marketing",
    icon: "🖌️",
    summaryExample:
      "Creative graphic designer with 5+ years producing compelling visual content for print and digital media. Expert in Adobe Creative Suite, brand identity design, and motion graphics. Portfolio includes work for Fortune 500 clients.",
    keySkills: [
      "Adobe Photoshop",
      "Illustrator",
      "InDesign",
      "After Effects",
      "Figma",
      "Brand Identity",
      "Typography",
      "Print Design",
      "Motion Graphics",
      "UI Design",
    ],
    experienceHighlights: [
      "Designed complete brand identity systems for 20+ clients including logos, guidelines, and collateral",
      "Created marketing materials that contributed to a 40% increase in event attendance year-over-year",
      "Produced 500+ social media graphics maintaining brand consistency across 6 platforms",
      "Won 3 industry design awards including Best Brand Identity at the Regional Design Awards 2025",
    ],
  },
  {
    name: "Social Media Manager Resume",
    slug: "social-media-manager",
    title: "Social Media Manager",
    description:
      "A social media manager resume example highlighting audience growth, content creation, and engagement.",
    category: "Creative & Marketing",
    categorySlug: "creative-marketing",
    icon: "📱",
    summaryExample:
      "Social media strategist with 4+ years growing brand presence across Instagram, TikTok, LinkedIn, and X. Skilled in content creation, community management, and paid social. Grew combined following from 10K to 500K+.",
    keySkills: [
      "Content Creation",
      "Social Strategy",
      "Community Management",
      "Paid Social Ads",
      "Analytics",
      "Copywriting",
      "Video Editing",
      "Canva",
      "Hootsuite",
      "Influencer Marketing",
    ],
    experienceHighlights: [
      "Grew Instagram following from 5K to 250K in 18 months through organic content strategy",
      "Managed $50K/month paid social budget achieving 4.5x ROAS across Facebook and Instagram",
      "Created viral TikTok campaign reaching 10M+ views and driving 25K website visits in 1 week",
      "Built influencer partnership program generating $500K in attributed revenue in first year",
    ],
  },
  // Entry Level
  {
    name: "Recent Graduate Resume",
    slug: "recent-graduate",
    title: "Recent Graduate",
    description:
      "A recent graduate resume example perfect for those entering the workforce with internship and academic experience.",
    category: "Entry Level",
    categorySlug: "entry-level",
    icon: "🎓",
    summaryExample:
      "Motivated recent graduate with a B.S. in Computer Science from State University. Completed 2 internships in software development with hands-on experience in React, Python, and agile workflows. Dean's List honors all 8 semesters.",
    keySkills: [
      "Python",
      "JavaScript",
      "React",
      "SQL",
      "Git",
      "Data Analysis",
      "Technical Writing",
      "Problem Solving",
      "Teamwork",
      "Communication",
    ],
    experienceHighlights: [
      "Developed a full-stack web application for senior capstone project, earning outstanding project award",
      "Completed summer internship at a SaaS company, contributing to 3 feature releases",
      "Led a team of 4 students in a hackathon, winning 2nd place among 30 teams",
      "Maintained a 3.8 GPA while working part-time and participating in 2 student organizations",
    ],
  },
  {
    name: "Career Changer Resume",
    slug: "career-changer",
    title: "Career Changer",
    description:
      "A career change resume example demonstrating transferable skills and a compelling narrative for switching industries.",
    category: "Entry Level",
    categorySlug: "entry-level",
    icon: "🔄",
    summaryExample:
      "Former marketing professional transitioning into UX design with a Google UX Design Certificate and portfolio of 5 case studies. Brings 7 years of user-focused thinking, data analysis, and stakeholder management experience.",
    keySkills: [
      "UX Research",
      "Wireframing",
      "Prototyping",
      "Figma",
      "User Testing",
      "Data Analysis",
      "Stakeholder Management",
      "Communication",
      "Project Management",
      "Problem Solving",
    ],
    experienceHighlights: [
      "Completed Google UX Design Professional Certificate with 5 end-to-end case studies",
      "Redesigned a nonprofit website as a volunteer project, improving user task completion by 40%",
      "Applied marketing analytics skills to conduct user research and create data-driven personas",
      "Managed cross-functional teams of 10+ in previous role, directly transferable to design sprints",
    ],
  },
  {
    name: "Internship Resume",
    slug: "internship",
    title: "Internship Applicant",
    description:
      "An internship resume example for college students seeking their first professional experience.",
    category: "Entry Level",
    categorySlug: "entry-level",
    icon: "📝",
    summaryExample:
      "Sophomore Computer Science major at State University seeking a summer 2026 software engineering internship. Proficient in Java, Python, and web development. Active member of ACM student chapter with strong teamwork skills.",
    keySkills: [
      "Java",
      "Python",
      "HTML/CSS",
      "JavaScript",
      "Git",
      "Data Structures",
      "Algorithms",
      "Teamwork",
      "Communication",
      "Time Management",
    ],
    experienceHighlights: [
      "Built a campus event management app as a class project, used by 200+ students",
      "Served as Teaching Assistant for Intro to Programming, helping 40 students improve their grades",
      "Participated in university hackathon, developing a food waste tracking prototype in 24 hours",
      "Maintained 3.7 GPA while working 15 hours/week in campus IT support",
    ],
  },
  // Additional popular examples
  {
    name: "Administrative Assistant Resume",
    slug: "administrative-assistant",
    title: "Administrative Assistant",
    description:
      "An administrative assistant resume example demonstrating organizational skills, office management, and communication.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "🗂️",
    summaryExample:
      "Highly organized administrative assistant with 4+ years supporting C-level executives in fast-paced environments. Expert in calendar management, travel coordination, and office operations. Proficient in Microsoft Office Suite and Google Workspace.",
    keySkills: [
      "Calendar Management",
      "Travel Coordination",
      "Microsoft Office",
      "Google Workspace",
      "Data Entry",
      "Filing Systems",
      "Phone Etiquette",
      "Event Planning",
      "Expense Reports",
      "Multitasking",
    ],
    experienceHighlights: [
      "Managed complex calendars for 3 C-level executives, coordinating 50+ meetings per week",
      "Organized company-wide quarterly events for 200+ employees, consistently under budget",
      "Implemented a digital filing system reducing document retrieval time by 70%",
      "Processed 100+ expense reports monthly with 99.5% accuracy and on-time completion",
    ],
  },
  {
    name: "Customer Service Resume",
    slug: "customer-service",
    title: "Customer Service Representative",
    description:
      "A customer service representative resume example highlighting communication skills, problem resolution, and metrics.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "🎧",
    summaryExample:
      "Customer-focused service representative with 3+ years in high-volume call centers. Skilled in conflict resolution, CRM systems, and cross-selling. Consistently exceeds performance targets with 98% customer satisfaction rating.",
    keySkills: [
      "Customer Service",
      "Conflict Resolution",
      "CRM Software",
      "Phone Support",
      "Email Support",
      "Live Chat",
      "Cross-Selling",
      "Product Knowledge",
      "Multitasking",
      "Data Entry",
    ],
    experienceHighlights: [
      "Handled 80+ customer interactions daily via phone, email, and live chat with 98% CSAT",
      "Resolved escalated complaints with 95% first-contact resolution rate, exceeding team average by 15%",
      "Generated $150K in upsell revenue through targeted product recommendations during support calls",
      "Trained 10 new hires on CRM systems and company procedures, reducing onboarding time by 2 weeks",
    ],
  },
  {
    name: "Sales Representative Resume",
    slug: "sales-representative",
    title: "Sales Representative",
    description:
      "A sales representative resume example showcasing revenue generation, client relationships, and quota achievement.",
    category: "Business & Finance",
    categorySlug: "business-finance",
    icon: "💼",
    summaryExample:
      "High-performing B2B sales representative with 5+ years consistently exceeding quarterly quotas by 120%+. Expert in consultative selling, pipeline management, and client relationship building. Closed $3M+ in new business annually.",
    keySkills: [
      "Consultative Selling",
      "Pipeline Management",
      "Salesforce",
      "Cold Calling",
      "Negotiation",
      "Presentations",
      "CRM Management",
      "Territory Planning",
      "Lead Qualification",
      "Closing",
    ],
    experienceHighlights: [
      "Exceeded annual sales quota by 130% in consecutive years, generating $3.5M in revenue",
      "Built and managed a pipeline of 200+ prospects, converting 25% to paying customers",
      "Expanded key accounts by 40% through strategic upselling and cross-selling initiatives",
      "Won 'Sales Representative of the Year' award for top performance among 50 reps",
    ],
  },
];

// ─── Tools ──────────────────────────────────────────────────────────────────

export const tools: Tool[] = [
  {
    name: "ATS Resume Checker",
    slug: "ats-resume-checker",
    description:
      "Check how well your resume will perform with Applicant Tracking Systems. Get an ATS compatibility score and actionable improvement suggestions.",
    icon: "🤖",
  },
  {
    name: "Resume Score Checker",
    slug: "resume-score-checker",
    description:
      "Get a comprehensive score for your resume covering formatting, content quality, keyword usage, and overall effectiveness.",
    icon: "📊",
  },
  {
    name: "Resume Keyword Optimizer",
    slug: "resume-keyword-optimizer",
    description:
      "Paste a job description and your resume to discover missing keywords. Optimize your resume to match what employers are looking for.",
    icon: "🔑",
  },
  {
    name: "Cover Letter Builder",
    slug: "cover-letter-builder",
    description:
      "Create professional cover letters with our guided builder. Choose from templates, customize content, and download as PDF.",
    icon: "✉️",
  },
  {
    name: "Resume to PDF Converter",
    slug: "resume-to-pdf",
    description:
      "Convert your resume from any format to a clean, professional PDF. Maintain formatting and ensure compatibility with any application portal.",
    icon: "📄",
  },
];

// ─── Guides ─────────────────────────────────────────────────────────────────

export const guides: Guide[] = [
  {
    name: "How to Write a Resume",
    slug: "how-to-write-a-resume",
    description:
      "A comprehensive step-by-step guide to writing a professional resume that gets interviews, from format to final draft.",
    icon: "📝",
  },
  {
    name: "Resume Format Guide",
    slug: "resume-format-guide",
    description:
      "Learn the differences between chronological, functional, and combination resume formats. Choose the right one for your situation.",
    icon: "📋",
  },
  {
    name: "ATS Resume Guide",
    slug: "ats-resume-guide",
    description:
      "Complete guide to beating Applicant Tracking Systems. Learn what ATS looks for, common mistakes, and how to optimize your resume.",
    icon: "🤖",
  },
  {
    name: "Resume Skills Guide",
    slug: "resume-skills-guide",
    description:
      "How to choose and list hard skills and soft skills on your resume. Includes industry-specific skill lists and formatting tips.",
    icon: "⭐",
  },
  {
    name: "Resume Summary Examples",
    slug: "resume-summary-examples",
    description:
      "100+ professional resume summary examples organized by industry. Learn how to write a compelling summary that hooks recruiters.",
    icon: "💡",
  },
  {
    name: "Action Verbs for Resumes",
    slug: "action-verbs",
    description:
      "500+ powerful action verbs organized by skill category. Replace weak language with impactful words that quantify your achievements.",
    icon: "💪",
  },
  {
    name: "Resume vs CV Guide",
    slug: "resume-vs-cv",
    description:
      "Understand the key differences between a resume and a CV. Learn when to use each format and how to structure both effectively.",
    icon: "📑",
  },
  {
    name: "Employment Gaps Guide",
    slug: "employment-gaps",
    description:
      "How to address and explain employment gaps on your resume. Strategies for turning gaps into strengths for any situation.",
    icon: "🔗",
  },
  {
    name: "Career Change Resume Guide",
    slug: "career-change-resume",
    description:
      "A detailed guide for career changers: how to highlight transferable skills, reframe your experience, and write a compelling narrative.",
    icon: "🔄",
  },
  {
    name: "How to Write a Cover Letter",
    slug: "how-to-write-a-cover-letter",
    description:
      "Step-by-step guide to writing cover letters that complement your resume. Includes templates, examples, and common mistakes to avoid.",
    icon: "✉️",
  },
];

// ─── Helper Functions ───────────────────────────────────────────────────────

export function getTemplatesByCategory(categorySlug: string): ResumeTemplate[] {
  return resumeTemplates.filter((t) => t.categorySlug === categorySlug);
}

export function getTemplateCategoryBySlug(slug: string): Category | undefined {
  return templateCategories.find((c) => c.slug === slug);
}

export function getExamplesByCategory(categorySlug: string): ResumeExample[] {
  return resumeExamples.filter((e) => e.categorySlug === categorySlug);
}

export function getExampleCategoryBySlug(slug: string): Category | undefined {
  return exampleCategories.find((c) => c.slug === slug);
}

export function getExampleBySlug(slug: string): ResumeExample | undefined {
  return resumeExamples.find((e) => e.slug === slug);
}

export function getTemplateBySlug(slug: string): ResumeTemplate | undefined {
  return resumeTemplates.find((t) => t.slug === slug);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
