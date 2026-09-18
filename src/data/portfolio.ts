export interface QuickBadge {
  text: string;
  iconType?: "education" | "research" | "work";
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  description: string;
  keyContribution: string;
  architecture?: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
}

export interface MediaProductionItem {
  id: string;
  title: string;
  roles: string[];
  client: string;
  url: string;
  thumbnail: string;
  videoUrl?: string;
  badge?: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: { label: string; text: string }[];
  skills?: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  publicationDate: string;
  authors: string[];
  researchFocus: string;
  dataModalities: string;
  link: string;
  image: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  url?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  url?: string;
  credentialId?: string;
}

export const portfolioData = {
  personal: {
    name: "Chandru Srinivasan",
    signatureLogo: "Chandru Srinivasan",
    role: "Solutions Strategist",
    discipline: "Computer Science & Engineering",
    roleSubtitle: "Solutions Strategist | Computer Science & Engineering",
    valueTagline: "Bridging technical systems with business, campaign, and digital strategy.",
    avatarUrl: "/chandru-avatar.jpg",
    email: "chandrus1909@gmail.com",
    phone: "(+91) 9360199072",
    location: "Salem & Bengaluru, India",
    linkedin: "https://linkedin.com",
    linkedinName: "Chandru S",
    templateRepo: "https://github.com",
    templateStars: 204,
  },

  quickBadges: [
    {
      text: "B.E. Computer Science & Engineering",
      iconType: "education",
    },
    {
      text: "Published ML Researcher (IJAEMA 2024)",
      iconType: "research",
    },
    {
      text: "Current: Junior Solution Strategist at 88GB",
      iconType: "work",
    },
  ] as QuickBadge[],

  about: {
    summary:
      "Solutions Strategist and Computer Science & Engineering graduate bridging technical systems with business, campaign, and digital strategy. Proven track record in cross-functional problem-solving, process optimization, and data-backed decision-making. Skilled at leveraging solution architecture and creative strategy to drive operational efficiency, technology integration, and strategic business growth.",
    languages: [
      { name: "English", level: "Proficient (C1)" },
      { name: "Tamil", level: "Native" },
    ],
    locations: "Salem / Bengaluru, India",
  },

  navigation: [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Media", href: "#media-production" },
    { name: "Research", href: "#research" },
    { name: "Skills", href: "#skills" },
    { name: "Credentials", href: "#credentials" },
    { name: "Contact", href: "#contact" },
  ],

  experience: [
    {
      id: "exp-88gb-full",
      role: "Junior Solution Strategist",
      company: "88GB",
      location: "Bengaluru, India",
      period: "February 2026 – Present",
      highlights: [
        {
          label: "Client & Campaign Strategy",
          text: "Serve as the strategic bridge between clients and internal teams, converting business briefs into brand proposals, pitch decks, and monthly KPI performance reports.",
        },
        {
          label: "Operations & Delivery",
          text: "Oversee multi-channel social media execution and streamline workflows across creative, design, and media teams to eliminate bottlenecks and hit project deadlines.",
        },
      ],
      skills: ["Campaign Strategy", "Brand Proposals", "Pitch Decks", "KPI Reporting", "Cross-Functional Leadership"],
    },
    {
      id: "exp-88gb-intern",
      role: "Creative Strategist Intern",
      company: "88GB",
      location: "Bengaluru, India",
      period: "October 2025 – January 2026",
      highlights: [
        {
          label: "Content Strategy & Scripting",
          text: "Formulated monthly social media calendars and ideated visual storyboards, narrative frameworks, and scripts to strengthen brand positioning across digital platforms.",
        },
        {
          label: "Production & Alignment",
          text: "Scripted and featured as on-camera talent in promotional video campaigns (real estate & internal IP) while coordinating with design teams to align assets with client KPIs.",
        },
      ],
      skills: ["Storyboarding", "Video Scripting", "On-Camera Presentation", "Brand Positioning"],
    },
    {
      id: "exp-ybi",
      role: "Data Science Intern",
      company: "YBI Foundation Pvt. Ltd.",
      location: "Remote",
      period: "July 2025",
      highlights: [
        {
          label: "Predictive Analytics",
          text: "Engineered a Logistic Regression predictive model to analyze complex structured datasets for diagnostic classification.",
        },
      ],
      skills: ["Python", "Logistic Regression", "Data Science", "Model Evaluation"],
    },
    {
      id: "exp-imagecon",
      role: "Machine Learning Intern",
      company: "Imagecon India Pvt. Ltd.",
      location: "Salem, India",
      period: "April 2022",
      highlights: [
        {
          label: "Pipeline Engineering",
          text: "Spearheaded data preprocessing and missing-value imputation pipelines in Python for a financial prediction model.",
        },
      ],
      skills: ["Python", "Feature Engineering", "Data Preprocessing", "Financial Modeling"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "thyroid-detection",
      title: "Differential Evolution Optimal ML for Thyroid Disease Detection",
      type: "Machine Learning & Predictive Healthcare",
      description:
        "Applied Differential Evolution (DE) optimization to machine learning models (achieving up to 95% accuracy with AdaBoost) to enhance predictive performance in thyroid detection.",
      keyContribution:
        "Applied Differential Evolution (DE) optimization to machine learning models (achieving up to 95% accuracy with AdaBoost) to enhance predictive performance.",
      architecture:
        "Implemented Conditional GANs (CTGAN) to resolve dataset class imbalance and improve model generalization.",
      tags: ["Machine Learning", "Differential Evolution", "AdaBoost", "CTGAN", "Healthcare AI"],
      image: "/thyroid-detection.jpg",
      liveUrl: "https://thyroidetector.netlify.app/",
      badge: "95% Accuracy · DE Optimized",
    },
    {
      id: "predictive-classifier",
      title: "Predictive Diagnostic Classifier",
      type: "Data Science & Diagnostics",
      description:
        "Built and evaluated a Logistic Regression model for structured health diagnostic benchmarks with extensive ROC and feature importance analysis.",
      keyContribution:
        "Engineered diagnostic classification pipelines with benchmark evaluation against medical dataset criteria.",
      tags: ["Data Science", "Python", "Logistic Regression", "ROC Analysis", "Diagnostics"],
      image: "/classifier-project.jpg",
      badge: "Healthcare Benchmarks",
    },
    {
      id: "financial-pipeline",
      title: "Financial Data Preprocessing Pipeline",
      type: "Data Engineering & Preprocessing",
      description:
        "Designed automated missing-value imputation, normalization, and feature scaling pipelines in Python for financial data prediction.",
      keyContribution:
        "Engineered robust end-to-end data preprocessing pipelines improving downstream model convergence by 25%.",
      tags: ["Data Engineering", "Python", "Imputation", "Feature Scaling", "Pipelines"],
      image: "/convot.jpg",
      badge: "Production Pipeline",
    },
  ] as ProjectItem[],

  mediaProduction: [
    {
      id: "reel-real-estate",
      title: "Real Estate Property Walkthrough",
      roles: ["Scriptwriter", "On-Camera Host"],
      client: "Promotional Property Showcase",
      url: "https://www.instagram.com/reel/DZUvwFeE4Fu/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
      thumbnail: "/images/reels/real-estate-preview.jpg",
      videoUrl: "/images/reels/real-estate-preview.mp4",
      badge: "Instagram Reel",
      description: "Crafted the property showcase narrative, scripted key architectural highlights, and hosted the video on-camera for an engaging digital audience.",
    },
    {
      id: "reel-spatial-breakdown",
      title: "Understanding Property Spaces & Utility",
      roles: ["Scriptwriter", "On-Camera Presenter"],
      client: "Spatial Breakdown & Layouts",
      url: "https://www.instagram.com/reel/Daae6GWqCS2/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
      thumbnail: "/images/reels/spatial-breakdown-preview.jpg",
      videoUrl: "/images/reels/spatial-breakdown-preview.mp4",
      badge: "REAL ESTATE INSIGHTS",
      description:
        "Scripted and hosted an educational breakdown explaining functional space utilization, layout efficiency, and square footage value for prospective homebuyers.",
    },
  ] as MediaProductionItem[],

  research: {
    title: "Machine Learning for the Diagnosis of Parkinson's Disease",
    journal:
      "The International Journal Of Analytical And Experimental Modal Analysis (IJAEMA), Volume XVI, Issue III, March 2024",
    publicationDate: "March 2024",
    authors: [
      "Mrs. S. Sasikala ME",
      "Chandru S",
      "Janarthanan S",
      "Ashiq S A",
      "Bhuvaneswaran S",
    ],
    researchFocus:
      "Explored multi-modal machine learning architectures (SVM, Random Forests, Deep Learning) to reduce clinical subjectivity in early Parkinson’s detection.",
    dataModalities:
      "Vocal acoustics, wearable motion sensor metrics, and brain imaging scans for disease progression monitoring.",
    link: "https://drive.google.com/file/d/1SlTD8Hf4Ofnj6A-cNi7ZgJNFyNMgTGPH/view",
    image: "/journal-publication.jpg",
  } as ResearchPaper,

  skillsCategories: [
    {
      category: "Data & Machine Learning",
      skills: [
        "Python",
        "AdaBoost",
        "Conditional GANs (CTGAN)",
        "Support Vector Machines (SVM)",
        "Random Forests",
        "Logistic Regression",
      ],
    },
    {
      category: "Strategy & Marketing",
      skills: [
        "Campaign Strategy",
        "Brand Proposals",
        "Pitch Decks",
        "Strategic Planning",
        "KPI Reporting",
        "Social Media Roadmaps",
      ],
    },
    {
      category: "Creative & Media",
      skills: [
        "Storyboarding",
        "Video Scripting",
        "On-Camera Presentation",
        "Creative Direction",
      ],
    },
    {
      category: "Productivity & Collaboration",
      skills: [
        "Microsoft PowerPoint",
        "Microsoft Excel",
        "Microsoft Office",
        "Google Docs",
        "Cross-functional Team Leadership",
      ],
    },
  ] as SkillCategory[],

  education: [
    {
      degree: "B.E. in Computer Science and Engineering",
      institution: "R P Sarathy Institute of Technology",
      period: "2021 – 2025",
      grade: "8.49 CGPA",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "SSRM Higher Secondary School",
      period: "2019 – 2021",
      grade: "91.5%",
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Little Flower Matriculation School",
      period: "2018 – 2019",
      grade: "90.2%",
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Data Science Job Simulation",
      issuer: "BCGX Forage",
      url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/BCG%20/Tcz8gTtprzAS4xSoK_BCG_qrzj8BWkzHMh7CFGz_1719587657081_completion_certificate.pdf",
    },
    {
      title: "Blockchain and its Applications",
      issuer: "NPTEL",
      url: "https://drive.google.com/file/d/1sYaZl80PYKlHvf2zNQo5mkqoYDH6Vvr1/view?usp=sharing",
    },
    {
      title: "Python Fundamentals for Beginners",
      issuer: "Great Learning",
      url: "https://drive.google.com/file/d/1wMR69g_I_tT8pRGOwGny3V2mmb6unPMf/view?usp=drive_link",
    },
    {
      title: "Basics of Python",
      issuer: "Infosys Springboard",
      url: "https://drive.google.com/file/d/1H-_4F8S1SvJxLK99eArX1MLxjkjGCaoo/view?usp=sharing",
    },
    {
      title: "Data Science and Machine Learning Internship",
      issuer: "YBI Foundation",
      url: "https://drive.google.com/file/d/1vYWw1-rRCM-8fnzEG4fNBE06Uh-g-yF3/view?usp=sharing",
    },
    {
      title: "Online Portfolio Using GitHub",
      issuer: "Guvi",
      url: "https://www.guvi.in/verify-certificate?id=782P1V3L99M6172e2N",
    },
  ] as CertificationItem[],
};
