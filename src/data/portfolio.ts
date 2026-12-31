export interface NavItem {
  label: string;
  href: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  status: string;
  description: string;
  tools: string;
  demonstrates: string;
  url: string;
  fullWidthOnDesktop?: boolean;
}

export interface ContactRow {
  label: string;
  displayValue: string;
  href?: string;
  external?: boolean;
  breakAll?: boolean;
  tabularNums?: boolean;
}

export const PROFILE = {
  name: 'Christan Angelo Parcon',
  role: 'Aspiring Executive Virtual Assistant | Organized Support with an IT Background',
  footerRole: 'Aspiring Executive Virtual Assistant',
  heroBio:
    'I help busy founders and small business owners keep documents, schedules and tasks in order, so they can focus on running their business.',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAqIiQLc4UBRhpGS4ACaCQxnvUKfm8VtKMEKXYwAKm2-x5BEJ9_xQu1Za6k8iaRl001ZXEvXFhtoX90pO6JmVvoCalsP3hmcczMnQg-3E622mf7KrTnZazH12Am2WxEBpRuOW56Ps7-SeSLNKm5r8gXx0v-VgJqtzmOWmJ3MaZ4dj8IWS5JFqX5FsvIP0CIsQNplopIetZgJpz33Ns6XVKSZDjNANoCHv3I8QYMPtJfMivpkW9K450vYD2t',
  portraitAlt: 'Portrait of Christan Angelo Parcon in a dark suit and tie',
  storyParagraphs: [
    'I’m a third-year BS Information Technology student at the University of Batangas, Lipa Campus, in the Philippines. In 2025, I did data entry at Nevada Desert Corporation.',
    'My studies have given me a comfortable footing with software and problem-solving. I’m now applying that background to virtual assistance, where organization and follow-through matter every day.',
  ],
  storyQuote:
    '"I’m becoming a Virtual Assistant so I can put my IT background, data-entry experience, and love for organizing information to work helping busy business owners stay on top of their daily operations while I complete my degree. I enjoy conducting research, turning raw data into clear records, and supporting people in a reliable, part-time remote role."',
  strengths:
    'Problem-solving, time management, learning new tools, software setup, and AI-assisted work that I review before sharing.',
  email: 'christanangelop@gmail.com',
  phone: '+639155413146',
  linkedinUrl: 'http://www.linkedin.com/in/christan-angelo-parcon-1556113b3',
  jobstreetUrl: 'https://ph.jobstreet.com/profiles/christanangelo-parcon-6tqzglbvhg',
  resumeUrl: 'https://drive.google.com/file/d/12bSDUlb29jX9H0w8ZaRKIcJATZpSByX9/view?usp=sharing',
  availability: '6pm - 2am UTC+08:00',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'My Story', href: '#my-story' },
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Work', href: '#work' },
  { label: 'Connect', href: '#connect' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Honesty',
    description: 'I’m clear about what I can do and what I’m still learning.',
  },
  {
    title: 'Care',
    description: 'I compare my work with the instructions and source files before sending it.',
  },
  {
    title: 'Growth',
    description: 'I’m willing to learn the tools and processes you already use.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Documents and files',
    description: 'formatting documents, organizing folders and keeping versions clear',
  },
  {
    title: 'Reports and presentations',
    description: 'preparing simple, readable business materials',
  },
  {
    title: 'Task and schedule support',
    description: 'organizing priorities, deadlines and basic calendar entries',
  },
  {
    title: 'Spreadsheet and research support',
    description: 'basic data organization and online research',
  },
];

export const TOOLS_I_USE: string[] = [
  'Google Docs',
  'Sheets',
  'Drive',
  'Calendar',
  'Microsoft Word',
  'Excel',
  'PowerPoint',
  'Claude',
];

export const CURRENTLY_BUILDING: string[] = [
  'Gmail management',
  'spreadsheet formulas',
  'ClickUp',
  'Canva',
  'Zapier',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    title: '1. Project 01: Professional Client Email (Simulated).',
    shortTitle: '1. Project 01: Professional Client Email',
    status: 'Simulated',
    description: 'A sample email written for a business client scenario.',
    tools: '[Tool used].',
    demonstrates: 'clear, polite written communication.',
    url: 'https://docs.google.com/document/d/1XiPU7nlp4BeXV2LB8XtzrIrZ6TU6Qt3cVsieQwJV3pY/edit?usp=drive_link',
  },
  {
    id: 'project-02',
    title: '2. Project 02: Executive Task Tracker (Simulated).',
    shortTitle: '2. Project 02: Executive Task Tracker',
    status: 'Simulated',
    description: 'A sample tracker for organizing an executive’s tasks.',
    tools: 'Google Excel.',
    demonstrates: 'prioritizing and following up on tasks.',
    url: 'https://docs.google.com/spreadsheets/d/1BivSzbKnNXqWuRk70AAdegTEGrcrkUNtfWdIw0hdqzo/edit?usp=drive_link',
  },
  {
    id: 'project-03',
    title: '3. Project 03: Calendar Management (Simulated).',
    shortTitle: '3. Project 03: Calendar Management',
    status: 'Simulated',
    description: 'A sample schedule for managing appointments and deadlines.',
    tools: 'Google Calendar.',
    demonstrates: 'organizing time and spotting schedule clashes.',
    url: 'https://drive.google.com/file/d/1eT9U0XhI8LYKpKGui9wZYUjEL7Z7XNuP/view?usp=drive_link',
  },
  {
    id: 'project-04',
    title: '4. Project 04: Data Entry Sample (Simulated).',
    shortTitle: '4. Project 04: Data Entry Sample',
    status: 'Simulated',
    description: 'A sample dataset entered and organized in a spreadsheet.',
    tools: 'Google Sheets.',
    demonstrates: 'orderly records and attention to detail.',
    url: 'https://drive.google.com/file/d/14VmNJAhbTFWXEZ_jsnv9LIwzTATgX63n/view?usp=drive_link',
  },
  {
    id: 'project-05',
    title: '5. Project 05: Apex Salary Report (Simulated).',
    shortTitle: '5. Project 05: Apex Salary Report',
    status: 'Simulated',
    description: 'A sample salary report using practice data.',
    tools: 'Excel.',
    demonstrates: 'presenting spreadsheet information clearly.',
    url: 'https://docs.google.com/spreadsheets/d/1vfBO9-Se0-sFZ4e7Hhv9aKw-ki0mXGp-/edit?usp=drive_link&ouid=113820661226601173112&rtpof=true&sd=true',
    fullWidthOnDesktop: true,
  },
];

export const CONTACT_ROWS: ContactRow[] = [
  {
    label: 'Email:',
    displayValue: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    breakAll: true,
  },
  {
    label: 'Contact:',
    displayValue: PROFILE.phone,
    href: `tel:${PROFILE.phone}`,
    tabularNums: true,
  },
  {
    label: 'LinkedIn:',
    displayValue: PROFILE.linkedinUrl,
    href: PROFILE.linkedinUrl,
    external: true,
    breakAll: true,
  },
  {
    label: 'JobStreet:',
    displayValue: PROFILE.jobstreetUrl,
    href: PROFILE.jobstreetUrl,
    external: true,
    breakAll: true,
  },
  {
    label: 'Resume:',
    displayValue: PROFILE.resumeUrl,
    href: PROFILE.resumeUrl,
    external: true,
    breakAll: true,
  },
  {
    label: 'Availability:',
    displayValue: PROFILE.availability,
    tabularNums: true,
  },
];

export const RESUME_DETAILS = {
  experienceTitle: 'Data Entry — Nevada Desert Corporation',
  experiencePeriod: '2025',
  experienceDescription:
    'Turning raw data into clear records and comparing work against instructions and source files before sending.',
  educationTitle: 'BS Information Technology (Third-Year Student)',
  educationSchool: 'University of Batangas, Lipa Campus, Philippines',
  coreSupportDescription:
    'Documents and files, reports and presentations, task and schedule support, and spreadsheet and research support.',
};
