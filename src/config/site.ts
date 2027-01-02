/**
 * Single source of truth for everything about the person and the site.
 * Nothing personal should be hard-coded into a page or component - change it
 * here and it updates everywhere, including meta tags and structured data.
 */

export const site = {
  name: 'Larry Otieno',
  role: 'Full-Stack Developer • Cybersecurity & AI • Technical VA',
  shortRole: 'Developer • Security/AI • VA',
  tagline: 'Software, security, and technical support grounded in practical experience.',
  description:
    'Computer Security and Forensics graduate (B.Sc., Kabarak University, 18 December 2026) with full-stack development, cybersecurity and applied AI project experience, ICT support experience, and executive technical virtual assistant training.',
  university: 'Kabarak University',
  location: 'Nairobi, Kenya',
  timezone: 'EAT (UTC+3)',
  url: 'https://larry-otieno.github.io/My-Porfolio',
} as const;

export const contact = {
  email: 'otienolarry7@gmail.com',
  /** Displayed with non-breaking spaces; `tel` is the dial-able form. */
  phone: { display: '+254 790 247 511', tel: '+254790247511' },
  /**
   * Paste a form endpoint here to make the contact form deliver mail
   * (https://formspree.io or https://web3forms.com - both have free tiers).
   * While this is empty the form falls back to opening the visitor's mail
   * client, so a message is never silently discarded.
   */
  formEndpoint: '',
} as const;

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail';
};

/**
 * Only links that actually resolve belong here. A profile with no URL should
 * stay commented out rather than ship as a dead link.
 */
export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/larry-otieno',
    handle: 'github.com/larry-otieno',
    icon: 'github',
  },
  // TODO: add LinkedIn once the profile URL is known, e.g.
  // {
  //   label: 'LinkedIn',
  //   href: 'https://www.linkedin.com/in/YOUR-HANDLE/',
  //   handle: 'linkedin.com/in/YOUR-HANDLE',
  //   icon: 'linkedin',
  // },
  {
    label: 'Email',
    href: `mailto:${contact.email}`,
    handle: contact.email,
    icon: 'mail',
  },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Software Engineering', href: '/software-engineering' },
  { label: 'Cybersecurity', href: '/cybersecurity' },
  { label: 'Virtual Assistance', href: '/virtual-assistance' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Writeups', href: '/writeups' },
  { label: 'Contact', href: '/contact' },
] as const;

export const careerTracks = [
  {
    title: 'Full-Stack Development',
    description:
      'Frontend-focused product engineering across Next.js, React and TypeScript, with hands-on API and database work.',
    evidence:
      'Built a live 52-route school and children’s home platform as a full-stack developer on contract.',
    href: '/software-engineering',
    linkLabel: 'Explore software engineering',
  },
  {
    title: 'Cybersecurity & AI',
    description:
      'Security engineering and forensics applied to real system workflows, alongside a team-built AI phishing detection project.',
    evidence:
      'SEMS reached 469/469 passing tests; PhishGuard-AI combines URL heuristics with model inference.',
    href: '/cybersecurity',
    linkLabel: 'Explore cybersecurity',
  },
  {
    title: 'Technical Virtual Assistance',
    description:
      'Executive technical virtual assistant training complemented by hands-on ICT helpdesk and systems support experience.',
    evidence:
      'Completed the Launch & Land VA Bootcamp and supported staff at the National Gender and Equality Commission.',
    href: '/virtual-assistance',
    linkLabel: 'Explore virtual assistance',
  },
] as const;

/**
 * Skills are grouped by domain and deliberately carry no percentage score.
 * Self-assigned numbers ("Ethical Hacking 85%") read as invented to anyone
 * hiring; the tools themselves are the credible signal.
 */
export const skillGroups = [
  {
    title: 'Full-Stack Development',
    description: 'Frontend-focused product development with practical backend, data, and delivery experience.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Next.js (App Router)',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Radix UI / shadcn',
      'TanStack Query',
      'Zustand',
      'React Hook Form + Zod',
      'Recharts',
      'Responsive/mobile-first design',
      'REST API integration (Axios)',
      'PHP 8 (OOP, PDO)',
      'RESTful API design',
      'Python (FastAPI)',
      'Node.js (Next.js SSR/API routes)',
      'MySQL',
      'PostgreSQL',
      'Schema design',
      'Migrations',
      'Query optimisation',
      'Git',
      'GitHub Actions',
      'Docker',
      'PHPStan',
      'ESLint',
      'cPanel',
      'Windows/Linux admin',
      'CI/CD',
    ],
  },
  {
    title: 'Cybersecurity & Applied AI',
    description: 'Applying security and forensic principles in software projects, with hands-on AI detection pipeline work.',
    items: [
      'Authentication & MFA',
      'JWT / RS256',
      'Argon2id',
      'AES-256-GCM envelope encryption',
      'SHA-256/HMAC hash-chain audit logging',
      'Threat modeling',
      'Incident response',
      'OWASP ZAP',
      'Burp Suite',
      'Autopsy',
      'FTK',
      'URL normalisation and heuristic features',
      'Python',
      'pandas',
      'scikit-learn',
      'XGBoost',
      'Streamlit',
      'Flask',
    ],
  },
  {
    title: 'Technical Virtual Assistance & ICT Support',
    description: 'Executive technical virtual assistant training backed by practical organizational IT support.',
    items: [
      'Executive technical virtual assistant training',
      'Helpdesk support',
      'Desktop, network and peripheral troubleshooting',
      'Data backup and recovery',
      'IT asset inventory',
      'Device configuration',
      'SQL Server Management Studio',
    ],
  },
] as const;

export const certifications = [
  {
    title: 'Launch & Land VA Bootcamp',
    issuer: 'Virtually Versed Africa',
    note: 'October 2026 cohort (19 October–1 November); completed 30 October 2026. Certificate No. VVA-2026-4BE3-U6A4.',
    href: 'https://virtuallysaitore.com/verify/VVA-2026-4BE3-U6A4',
  },
  {
    title: 'Diploma in Cyber Security (NIST CSF 2.0) & Cloud Security (CSA v5)',
    issuer: 'Professional development',
    note: 'Cybersecurity and cloud security professional development.',
  },
  {
    title: 'IBM SkillsBuild Cybersecurity Certificate',
    issuer: 'IBM SkillsBuild',
    note: 'In progress.',
  },
  {
    title: 'B.Sc. Computer Security and Forensics',
    issuer: 'Kabarak University',
    note: 'Graduated 18 December 2026. Relevant coursework: Cybersecurity Fundamentals, Digital Forensics, Network Security, and Database Systems.',
  },
] as const;

export const timeline = [
  {
    period: 'October–December 2025',
    title: 'ICT Intern — National Gender and Equality Commission',
    detail:
      'Provided helpdesk support, troubleshot desktop, network and peripheral issues, supported data backup and recovery, and managed IT asset inventory.',
  },
  {
    period: 'January–June 2026',
    title: 'Full-Stack Developer (Contract) — Oasis of Peace',
    detail:
      'Built the frontend end-to-end and contributed roughly half of the backend in a two-person team for a school and children’s home management platform now live in production.',
  },
  {
    period: 'May–July 2026',
    title: 'Lead Developer & Architect — SEMS capstone',
    detail:
      'Built an exam-leak prevention system with forensic watermarking and strict access controls; the stable baseline reached 469/469 passing tests.',
  },
  {
    period: 'October 2026',
    title: 'Launch & Land VA Bootcamp',
    detail:
      'Completed executive technical virtual assistant training with Virtually Versed Africa on 30 October 2026.',
  },
  {
    period: '18 December 2026',
    title: 'B.Sc. Computer Security and Forensics — Kabarak University',
    detail:
      'Graduated with relevant coursework in cybersecurity fundamentals, digital forensics, network security, and database systems.',
  },
] as const;

export const availability = [
  {
    title: 'Full-stack development',
    status: 'open' as const,
    detail: 'Seeking entry-level full-stack roles, with a frontend focus and security-minded approach.',
  },
  {
    title: 'Cybersecurity and applied AI',
    status: 'open' as const,
    detail: 'Seeking entry-level opportunities grounded in security engineering, forensics, and applied AI projects.',
  },
  {
    title: 'Technical virtual assistance and ICT support',
    status: 'open' as const,
    detail: 'Seeking executive technical VA and ICT roles, drawing on completed training and NGEC helpdesk experience.',
  },
  {
    title: 'Referee details',
    status: 'on-request' as const,
    detail: 'Academic references from Kabarak University available on request.',
  },
] as const;
