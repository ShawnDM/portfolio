// Edit this file to update the site. Everything on the page reads from here.

export const person = {
  name: 'Shawn Dela Masa',
  role: 'Technical Specialist, Money Support — Shopify',
  location: 'Toronto, Ontario',
  email: 'shawn.delamasa@gmail.com',
  github: 'https://github.com/ShawnDM',
  linkedin: 'https://www.linkedin.com/in/shawn-dela-masa-807ba114b/',
  headline: 'I turn messy customer problems into working systems.',
  subhead:
    'Toronto-based technical specialist across e-commerce, payments, integrations, and security operations. I diagnose complex issues, translate them clearly, and build the tools that make support work better.',
};

export const pillars = [
  {
    id: '01',
    title: 'Diagnose',
    body: 'Own complex escalations end to end — reproduce the issue, read the system behaviour, find the root cause instead of treating the symptom.',
  },
  {
    id: '02',
    title: 'Translate',
    body: 'Explain technical findings in plain language for customers, and turn customer pain into precise bug reports and product feedback for internal teams.',
  },
  {
    id: '03',
    title: 'Build',
    body: 'When the same friction keeps showing up, prototype the fix — internal tools, automations, and documentation that remove the work for everyone.',
  },
];

export type Build = {
  id: string;
  title: string;
  context: string;
  category: 'support' | 'play';
  problem: string;
  built: string;
  proves: string;
  link?: string;
  linkLabel?: string;
};

export const builds: Build[] = [
  {
    id: 'CASE-01',
    title: 'AI-powered support notes, inside Zendesk',
    context: 'Shopify · internal build',
    category: 'support',
    problem:
      'Writing clear, consistent support notes is essential — and slow. It pulls focus away from the customer in front of you.',
    built:
      'An AI-powered note-taking workflow integrated directly into Zendesk through a userscript, so drafting happens inside the tool support already lives in.',
    proves:
      'Finds friction inside a real workflow and ships a fix within its constraints, instead of asking people to adopt a new tool.',
  },
  {
    id: 'CASE-02',
    title: 'Team reporting & recap site',
    context: 'Shopify · internal build',
    category: 'support',
    problem:
      'Team reporting and year-end recaps were scattered and hard to share in a form people would actually read.',
    built:
      'A “2025 Recap” website for a previous team, built with Cursor and deployed internally — rapid development from idea to shared link.',
    proves:
      'Turns raw team data into a story stakeholders can open, understand, and pass along.',
  },
  {
    id: 'CASE-03',
    title: 'Coffee-chat matcher',
    context: 'Shopify · internal build',
    category: 'support',
    problem:
      'Meeting people outside your immediate team rarely happens by accident, especially in remote work.',
    built:
      'A randomized peer-matching tool for coffee chats — small, focused, and built to remove the “who should I reach out to?” step entirely.',
    proves:
      'Product thinking at small scale: identify the real blocker, automate exactly that, nothing more.',
  },
  {
    id: 'CASE-04',
    title: 'Game Jam game, from scratch',
    context: 'Shopify · company-wide Game Jam',
    category: 'play',
    problem:
      'A fixed deadline, an unfamiliar problem space, and a game that had to actually work by the end of it.',
    built:
      'A fully functional game developed and deployed from scratch during a company-wide Game Jam.',
    proves:
      'Fast learning and execution under time pressure — prototype, ship, iterate, in that order.',
  },
];

export const career = [
  {
    company: 'Shopify',
    role: 'Technical Specialist, Money Support',
    dates: 'Mar 2025 — Present',
    points: [
      'Advanced technical assistance for entrepreneurs and SMBs on e-commerce store infrastructure, using AI tools to accelerate complex escalations.',
      'Built three internal productivity tools: team reporting, AI-powered Zendesk support notes, and a coffee-chat matcher.',
      'Created documentation and mentored colleagues on getting started with AI-powered development.',
    ],
  },
  {
    company: '7shifts',
    role: 'Integrations & Pay Solutions Specialist',
    dates: 'Jan 2023 — Mar 2025',
    points: [
      'Primary customer contact for complex payment and integration issues across tip pooling, tip payouts, and payroll.',
      'Partnered with customers, internal teams, and third-party integration providers to align requirements and resolve implementation challenges.',
      'Tracked recurring issue patterns and turned them into actionable bug reports and product feedback.',
    ],
  },
  {
    company: 'Access 2 Networks',
    role: 'Security Operations Centre Analyst',
    dates: 'Dec 2021 — Jan 2023',
    points: [
      'Triaged security alerts, incident reports, and logs; assessed validity and communicated impact in clear, non-technical language.',
      'Troubleshot firewalls, VPNs, endpoints, access points, and MFA with vendors including Fortinet, SentinelOne, Check Point, and Aruba.',
      'Monitored SLA performance with a focus on response quality, accuracy, and timely reporting.',
    ],
  },
  {
    company: 'Staples',
    role: 'Technology Consultant',
    dates: 'Jul 2021 — Oct 2022',
    points: [
      'Translated technical concepts for non-technical customers and recommended systems suited to their needs.',
      'Led implementation of client technology solutions and prepared quotes.',
    ],
  },
];

export const toolkit = [
  {
    group: 'Support & escalations',
    items: ['SaaS troubleshooting', 'Incident handling', 'Root-cause analysis', 'Bug reporting', 'Zendesk', 'Slack'],
  },
  {
    group: 'Payments & integrations',
    items: ['Payment products', 'Third-party integrations', 'Tip & payroll systems', 'Stripe', 'E-commerce infrastructure'],
  },
  {
    group: 'Security & systems',
    items: ['Security operations', 'Authentication & MFA', 'VPNs & firewalls', 'Windows & macOS endpoints', 'Log analysis'],
  },
  {
    group: 'Building with AI',
    items: ['Cursor', 'Codex', 'Pi', 'ChatGPT', 'Claude', 'Gemini', 'Rapid prototyping', 'Technical documentation', 'Google Workspace'],
  },
];

export const education = {
  school: 'Toronto Metropolitan University',
  credential: 'Bachelor of Commerce, Business Technology Management',
  dates: 'Sep 2017 — Jun 2021',
};
