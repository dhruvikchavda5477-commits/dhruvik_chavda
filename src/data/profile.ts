export interface ProofStat {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  cgpa: string;
}

export interface CommunityItem {
  role: string;
  organization: string;
  shortOrg: string;
  date: string;
  summary: string;
}

export interface ProfileData {
  brand: string;
  name: string;
  roleHeadline: string;
  subHeadline: string;
  availabilityBadge: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  resumePath: string;
  resumeFilename: string;
  siteUrl: string;
  stats: ProofStat[];
  education: EducationItem[];
  community: CommunityItem[];
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://dhruvikchavda.vercel.app";

export const profile: ProfileData = {
  brand: "Dhruvik.dev",
  name: "Dhruvik Chavda",
  roleHeadline: "Full-Stack Developer (MERN, Next.js & Shopify)",
  subHeadline:
    "Building scalable SaaS platforms, production Shopify apps, and cost-efficient data pipelines—with hands-on product ownership.",
  availabilityBadge:
    "Open to Full-Stack, Shopify & Product-Minded Engineering Roles",
  location: "Ahmedabad, Gujarat, India",
  email: "dhruvikchavda5477@gmail.com",
  phone: "+91-7203000174",
  linkedin: "https://www.linkedin.com/in/dhruvik-chavda-167438285/",
  resumePath: "/Dhruvik_Chavda_Resume.pdf",
  resumeFilename: "Dhruvik_Chavda_Resume.pdf",
  siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  stats: [
    {
      value: "2 Years",
      label: "Experience",
      detail: "Production MERN, Next.js, NestJS & Shopify",
    },
    {
      value: "10+",
      label: "Production Shopify Apps",
      detail: "Unified analytics & merchant workflows",
    },
    {
      value: "~0.001 TiB/day",
      label: "BigQuery Footprint",
      detail: "Engineered to stay on the Free Tier",
    },
  ],
  education: [
    {
      institution: "GLS University",
      location: "Ahmedabad, Gujarat",
      degree: "Master of Computer Applications (MCA)",
      period: "Jul 2023 – Jun 2025",
      cgpa: "CGPA: 8.5 / 10",
    },
    {
      institution: "Shree Uttar Gujarat BCA College",
      location: "Surat, Gujarat",
      degree: "Bachelor of Computer Applications (BCA)",
      period: "2019 – 2022",
      cgpa: "CGPA: 8.07 / 10",
    },
  ],
  community: [
    {
      role: "Event Organizer",
      organization: "Google Developers Group (GDG)",
      shortOrg: "GDG",
      date: "Jul 2025",
      summary:
        "Organized developer events and delivered hands-on technical workshops for the local engineering community.",
    },
    {
      role: "Community Lead",
      organization: "Developer Student Clubs (DSC)",
      shortOrg: "DSC",
      date: "Mar 2024",
      summary:
        "Conducted online and offline technical and soft-skills training sessions impacting 300+ students.",
    },
  ],
};
