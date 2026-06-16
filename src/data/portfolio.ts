export const personalInfo = {
  name: 'Hermawan Hantanto',
  role: 'Backend Developer, Cloud Engineer & AI Enthusiast',
  location: 'Yogyakarta, Indonesia',
  education: 'Bachelor of Informatics, Universitas Atma Jaya Yogyakarta (2021 - 2026), GPA 3.65',
  availability: 'Available from September 2026',
  email: 'hermawan.hant@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hermawan-hantanto-488944221',
  github: 'https://github.com/hermawanhantanto',
  headline:
    'I build the behind-the-scenes systems that power apps, run them on the cloud, and use AI to make them smarter.',
  shortBio:
    'I am a software engineer with two years of hands-on experience building backend education enterprise systems for the European market. I work on the parts of software you do not see such as servers, databases, cloud setup, and the logic that connects everything together. Lately, I have also been integrating AI into real products.',
  motivation:
    'I like solving real problems with code. Whether it is making a slow system faster, automating boring tasks, or adding AI to help users make better decisions, I enjoy building things that actually work and make life easier.'
}

export const experiences = [
  {
    period: 'Dec 2025 - Aug 2026',
    title: 'Backend Developer, Production Support Team',
    company: 'ZettaByte Pte Ltd',
    highlights: [
      'Worked on the support team for a large education platform used by tens of thousands of users for over 8 years. Handled a steady flow of issues and got customers unblocked fast.',
      'Investigated root causes by reproducing and isolating each issue, then unblocking customers with safe data fixes, code fixes, or bulk fixes for other affected records.',
      'Debugged complex cases like race conditions, business logic errors, database errors, and slow APIs under tight time pressure.',
    ],
  },
  {
    period: 'Jan - Nov 2025',
    title: 'Co-Lead and Backend Developer, Feature Team',
    company: 'ZettaByte Pte Ltd',
    highlights: [
      'Drove the full software development lifecycle for new features, from gathering requirements and planning through development, testing, bug fixing, and shipping.',
      'Led backend technical planning for new features and made sure the team had clear specs to follow.',
      'Supported the team lead by tracking progress, onboarding new members, and helping the team stay on schedule.',
      'Built complete features for an education platform, from student workflows, finance workflows, document generation, and more.',
      'Worked closely with team members in Agile sprints.',
    ],
  },
  {
    period: 'Jul - Dec 2024',
    title: 'Cloud Engineer Intern',
    company: 'ZettaByte Pte Ltd',
    highlights: [
      'Joined QA-style testing to learn how the platform breaks, which shaped how I build more robust features.',
      'Refactored legacy code in an education ERP platform maintained for over 8 years.',
      'Built complex multi-workflow features such as new test types, student score calculations, and retake flows.',
      'Built a safe, reversible data-fix script that handled hundreds of thousands of records.',
      'Wrote Playwright end-to-end tests to cover complex multi-step workflows across the platform.',
    ],
  },
  {
    period: 'Dec 2024 - Jan 2025',
    title: 'Web Developer & Community Trainer',
    company: 'Padukuhan Bolang | KKN UAJY',
    highlights: [
      'Built the official website for Padukuhan Bolang, giving the village a stronger online presence.',
      'Worked with villagers to gather content that reflects the village\'s culture, traditions, and potential.',
      'Trained residents on how to maintain the website and use basic digital tools.',
      'Featured local traditions like Selikuran and Kenduri on the website to help preserve cultural heritage.',
      'Promoted local products and small businesses to help support the village\'s economy.',
    ],
  },
  {
    period: 'Feb - Jun 2024',
    title: 'Cloud Computing Cohort',
    company: 'Bangkit Academy',
    highlights: [
      'Completed 500+ hours of structured training in cloud computing (GCP) and applied AI as part of a cohort led by Google, Tokopedia, Gojek, and Traveloka.',
      'Designed and built the cloud backend for the team\'s capstone mobile app that helps parents detect child stunting risk early, using GCP serverless services, Docker, and Vertex AI Gemini.',
      'Built and deployed APIs to connect the mobile app with the cloud backend, and worked with ML engineers to integrate AI predictions for end users.',
    ],
  },
  {
    period: 'Mar - Jun 2024',
    title: 'Student Technical Mentor',
    company: 'Kelompok Studi Application & Database, UAJY',
    highlights: [
      'Mentored students on web development fundamentals and how to build real-world applications.',
      'Ran hands-on coding sessions to help students understand databases, APIs, and clean code practices.',
      'Created practical learning materials used across multiple mentoring sessions.',
    ],
  },
  {
    period: 'Aug - Sep 2023',
    title: 'Intensive React.js Bootcamp',
    company: 'Edspert.id',
    highlights: [
      'Completed an intensive React.js bootcamp focused on component architecture, state management, and responsive UI design.',
      'Built several frontend projects to practice modern React patterns and collaborative development.',
    ],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Enterprise Platform Migration',
    category: 'Infrastructure',
    role: 'Backend Developer',
    type: 'Work Assignment',
    summary:
      'Migrated a large education ERP platform used by tens of thousands of users, upgrading from Node.js 10 to 24 and MongoDB 4 to 8. Resolved hundreds of migration issues across the platform, tested every area to confirm nothing broke, fixed other security risks, refactored broken or inefficient code, and replaced deprecated packages with maintained alternatives.',
    disciplines: ['Legacy Modernization', 'Migration Testing', 'Security Hardening', 'Code Refactoring'],
  },
  {
    number: '02',
    title: 'Student Admission Feature',
    category: 'Product Feature',
    role: 'Backend Developer',
    type: 'Work Assignment',
    summary:
      'Built a customizable multi-step student admission flow that walks new students through every step, from filling in personal details and choosing a program, to selecting a payment plan, setting up payment, and processing the initial transaction. After payment, the system generates finance data based on the selected plan, activates the student\'s account, and officially registers them on the platform.',
    disciplines: ['Multi-Step Workflows', 'API Development', 'Technical Documentation', 'Cross-Team Collaboration'],
  },
  {
    number: '03',
    title: 'Auto Debit and Payment Reminder Feature',
    category: 'Product Feature',
    role: 'Backend Developer',
    type: 'Work Assignment',
    summary:
      'Built an auto-debit and payment reminder system for a large platform serving tens of thousands of users, automating recurring billing and deadline notifications. The system handles auto-debit flows for credit card and SEPA payments, sends scheduled reminders before payment deadlines, and replaces the manual billing process with a fully automated end-to-end system.',
    disciplines: ['Recurring Payments', 'Auto-Debit Systems', 'Scheduled Automation', 'Third-Party Integrations'],
  },
  {
    number: '04',
    title: 'Calculation Student Transcript Feature',
    category: 'Legacy Refactor',
    role: 'Backend Developer',
    type: 'Work Assignment',
    summary:
      'Refactored a core calculation module on a large education ERP that many other modules depended on. The original code was messy and hard to test, so I broke it into smaller, reusable pieces, improved the database queries, and added proper error logging so its significantly reducing crashes.',
    disciplines: ['Legacy Refactoring', 'Database Optimization', 'Error Handling', 'Test Coverage'],
  },
  {
    number: '05',
    title: 'StuntGuard AI Mobile Backend',
    category: 'Cloud + AI',
    role: 'Backend & Cloud Engineer',
    type: 'Capstone Program Assignment',
    summary:
      'Built the cloud backend for a mobile app that uses AI to help parents monitor child growth and detect stunting risk early. Deployed on Google Cloud using serverless services and Docker containers, and connected AI models to give parents real-time, personalized health tips.',
    disciplines: ['Serverless Architecture', 'AI Model Integration', 'Cloud Deployment', 'Mobile Backend'],
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'GraphQL'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Prisma ORM', 'Mongoose', 'BullMQ', 'RESTful APIs', 'Stripe'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TanStack Query', 'Tailwind CSS', 'shadcn/ui', 'HTML', 'CSS'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['GCP', 'AWS', 'Docker', 'Jenkins', 'Nginx', 'Playwright'],
  },
  {
    category: 'AI Engineering',
    items: ['Claude Code', 'Vertex AI Gemini', 'TensorFlow.js', 'OpenAI API', 'MCP', 'RAG', 'Vercel AI SDK'],
  },
]

export const certifications = [
  'Claude Code for Professional Developers — Mosh Hamedani',
  'Google Cloud Certified | Associate Cloud Engineer',
  'Menjadi Google Cloud Engineer',
  'Architecting on AWS (Membangun Arsitektur Cloud di AWS)',
  'Node.js Application Developer Certification',
  'Ultimate Next.js Framework Certification',
  'Belajar Prinsip Pemrograman SOLID',
  'Belajar Dasar AI',
]

export const contact = {
  email: 'hermawan.hant@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hermawan-hantanto-488944221',
  github: 'https://github.com/hermawanhantanto',
}
