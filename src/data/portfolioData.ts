export interface CaseStudyFeature {
  title: string;
  detail: string;
  isPlaceholder?: boolean;
}

export interface CaseStudyScreenshotSlot {
  figure: string;
  title: string;
  caption: string;
  image?: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
}

export interface ProjectCaseStudy {
  pageTitle: string;
  category: string;
  shortIntro: string;
  overview: string;
  problemOrConceptHeading: 'Problem' | 'Concept';
  problemOrConcept: string;
  solution?: string;
  featuresHeading: 'Key Features' | 'Features';
  featuresIntro?: string;
  features: CaseStudyFeature[];
  verifiedTechnologies: string[];
  technologyNote?: string;
  learningHeading: string;
  learningParagraphs: string[];
  visualSlots: {
    primary: CaseStudyScreenshotSlot;
    secondary: CaseStudyScreenshotSlot;
  };
}

export interface ProjectItem {
  id: string;
  slug: string;
  route: string;
  index: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  highlight?: string;
  keyHighlights?: string[];
  extendedOverview: string;
  stack: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  liveDemoPlaceholder?: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
}

export const SOCIAL_PROFILES = {
  github: {
    label: 'GitHub',
    handle: 'github.com/VISHNUPRASAD-24',
    url: 'https://github.com/VISHNUPRASAD-24',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/vishnu-prasad-0247562ba',
    url: 'https://www.linkedin.com/in/vishnu-prasad-0247562ba',
  },
  email: {
    label: 'Email',
    displayValue: 'Email address placeholder (coming soon)',
    isPlaceholder: true,
  },
};

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export interface JourneyItem {
  index: string;
  pillar: string;
  title: string;
  context: string;
  description: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  note: string;
  isExternal: boolean;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  name: 'Vishnu Prasad S.',
  shortName: 'Vishnu Prasad S.',
  positioning: [
    'AI & Technology Product Builder',
    'Creative Thinker',
    'CSE (AI & ML)',
  ],
  headline: 'I turn ideas into digital experiences.',
  intro:
    'Exploring the intersection of artificial intelligence, emerging technologies, and thoughtful product development — shaping concepts into useful, human-centered digital solutions.',
  heroImage: '/assets/aistudio/WhatsApp_Image_2026-09-29_at_11.00.20_PM_ce9074e0.jpeg',
  heroImageAlt: 'Portrait photograph of Vishnu Prasad S.',
  about: {
    leadStatement:
      'Building technology that feels purposeful, clear, and genuinely helpful.',
    paragraphs: [
      'I am a B.E. Computer Science and Engineering (AI & ML) student driven by curiosity for how artificial intelligence and emerging technologies can solve real-world problems.',
      'Beyond writing code, I care deeply about product thinking — understanding the people behind a problem, structuring clear solutions, and crafting digital experiences that are intuitive to use.',
      'I enjoy continuous learning, presenting ideas with clarity, and turning early concepts into working digital products through iteration and creative experimentation.',
    ],
    pillars: [
      {
        title: 'Academic Foundation',
        detail: 'B.E. Computer Science and Engineering (AI & ML)',
      },
      {
        title: 'Product Focus',
        detail: 'AI products, emerging technologies, and practical digital solutions',
      },
      {
        title: 'Creative Practice',
        detail: 'Learning, presenting ideas, and shipping meaningful experiences',
      },
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'daviz',
    slug: 'daviz',
    route: '/projects/daviz',
    index: '01',
    name: 'DAVIZ',
    category: 'AI-Powered Academic Assistant and Student Management System',
    subtitle: 'AI-Powered Academic Assistant and Student Management System',
    description:
      'An AI-powered academic assistant and student management system created to organize academic workflows and assist students in managing their learning experience.',
    extendedOverview:
      'DAVIZ brings together intelligent academic assistance and structured student management in a single digital workspace — designed around clarity, everyday academic utility, and approachable interaction.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    image: '/src/assets/images/project_daviz_preview_1797165801489.jpg',
    imageAlt:
      'Visual preview of DAVIZ, an AI-powered academic assistant and student management system interface on a bright studio desk',
    githubUrl: 'https://github.com/VISHNUPRASAD-24/DAVIZ',
    liveDemoPlaceholder: 'https://daviz-demo.example.com',
    featured: true,
    caseStudy: {
      pageTitle: 'DAVIZ – AI-Powered Academic Assistant and Student Management System',
      category: 'AI & Full-Stack Product',
      shortIntro:
        'An AI-powered academic assistant and student management platform designed to unify institutional workflows, academic monitoring, and intelligent document support.',
      overview:
        'DAVIZ is an AI-powered academic assistant and student management platform designed to connect students, faculty, mentors, parents, and administrators within one cohesive workspace. Rather than treating academic tracking and AI assistance as separate tools, DAVIZ brings day-to-day academic operations, role-specific workflows, and document-grounded guidance together in a single system.',
      problemOrConceptHeading: 'Problem',
      problemOrConcept:
        'Academic information, student performance tracking, and institutional communication are often scattered across different systems. Students juggle separate portals for schedules and assignments, faculty track attendance and grades across disconnected sheets, and mentors, parents, or administrators lack a unified picture to identify support needs early.',
      solution:
        'DAVIZ addresses this fragmentation through a unified academic management platform enhanced with AI-powered assistance and student monitoring. By combining multi-role access, structured student records, readiness and risk indicators, and RAG-based querying over academic documents, the platform helps each stakeholder stay aligned and informed.',
      featuresHeading: 'Key Features',
      featuresIntro:
        'Designed around real institutional workflows to support everyday management alongside AI-assisted academic guidance.',
      features: [
        {
          title: 'Multi-role management',
          detail:
            'Structured access and tailored workflows connecting students, faculty, mentors, parents, and administrators.',
        },
        {
          title: 'LLM-powered academic assistant',
          detail:
            'Conversational assistance to help answer academic questions and guide study and institutional tasks.',
        },
        {
          title: 'RAG-based academic document querying',
          detail:
            'Retrieval-augmented querying allowing users to ask questions grounded directly in academic documents.',
        },
        {
          title: 'Early Warning Risk Score',
          detail:
            'A structured indicator to surface students who may benefit from timely academic support and mentoring.',
        },
        {
          title: 'Industry Readiness Index',
          detail:
            'A clear view helping track academic and skill readiness alongside ongoing institutional progress.',
        },
        {
          title: 'Attendance monitoring',
          detail:
            'Centralized attendance tracking to keep students, faculty, and mentors aware of participation trends.',
        },
        {
          title: 'Assignment tracking',
          detail:
            'Organized visibility into coursework deadlines, submissions, and ongoing academic responsibilities.',
        },
        {
          title: 'Academic performance management',
          detail:
            'Consolidated academic records enabling clearer evaluation of progress across terms and subjects.',
        },
        {
          title: 'Excel-based student data import',
          detail:
            'Streamlined onboarding of student records from spreadsheet files to reduce manual administrative entry.',
        },
      ],
      verifiedTechnologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'MongoDB',
      ],
      learningHeading: 'My Learning',
      learningParagraphs: [
        'Building DAVIZ deepened my practical understanding of AI integration — specifically how to pair an LLM interface with Retrieval-Augmented Generation (RAG) so responses stay anchored to real academic documents rather than generic answers.',
        'Working across multi-role academic workflows taught me how different users (students, faculty, mentors, parents, and administrators) need distinct views of the same underlying data. Designing clear data boundaries, Excel import pipelines, and readable indicators like risk and readiness views strengthened my full-stack product development skills across React, Node.js, and MongoDB.',
      ],
      visualSlots: {
        primary: {
          figure: 'Fig. 01',
          title: 'Academic Workspace & Assistant Overview',
          caption:
            'Concept visual representing DAVIZ’s unified academic dashboard and AI assistant layout.',
          image: '/src/assets/images/project_daviz_preview_1797165801489.jpg',
          imageAlt:
            'DAVIZ academic assistant and student management interface preview',
        },
        secondary: {
          figure: 'Fig. 02',
          title: 'Multi-Role Workflows & RAG Querying',
          caption:
            'Screenshot placeholder — add actual captures of the RAG document query flow, Early Warning Risk Score, and Excel import screen.',
          isPlaceholder: true,
        },
      },
    },
  },
  {
    id: 'later',
    slug: 'later',
    route: '/projects/later',
    index: '02',
    name: 'LATER',
    category: 'Personal Productivity / Memory Management / Web Application',
    subtitle: 'Personal Productivity · Memory Management · Web App',
    description:
      'LATER is a personal memory and digital space application designed to help users save, organise and revisit meaningful digital moments, links and personal memories.',
    highlight:
      'Built with a focus on privacy, simplicity and a warm, minimal user experience. Designed to make saving and revisiting personal digital memories effortless.',
    keyHighlights: [
      'Digital pinboard & Connection Wall for organising saved memories',
      'Password-protected Private Space with private attachment encryption',
      'Support for images, files, attachments, and URL link previews',
      'Installable PWA with IndexedDB, LocalStorage & Android Share Target',
    ],
    extendedOverview:
      'LATER is a personal memory and digital space application designed to help users save, organise and revisit meaningful digital moments, links and personal memories — built around privacy, simplicity, and a warm, minimal experience.',
    stack: [
      'Progressive Web App (PWA)',
      'IndexedDB',
      'LocalStorage',
      'Private Attachment Encryption',
      'Android Share Target',
    ],
    image: '/src/assets/images/project_later_visual_1797354430907.jpg',
    imageAlt:
      'Editorial still life representing LATER — a warm linen pinboard with archival cotton cards, vellum envelopes, and a brass key symbolizing private digital memory curation',
    liveDemoUrl: 'https://later-bice.vercel.app/',
    caseStudy: {
      pageTitle: 'LATER – Personal Memory & Digital Space Web Application',
      category: 'Personal Productivity / Memory Management / Web Application',
      shortIntro:
        'A personal memory and digital space application designed to help users save, organise, and revisit meaningful digital moments, links, and personal memories with privacy and calm simplicity.',
      overview:
        'LATER is a personal memory and digital space application built with a focus on privacy, simplicity, and a warm, minimal user experience. It gives users a dedicated, uncluttered space to collect links, attachments, connections, and personal moments they want to return to — without the noise of conventional feeds or scattered bookmarks.',
      problemOrConceptHeading: 'Problem',
      problemOrConcept:
        'Meaningful links, personal notes, images, and saved files often end up scattered across browser bookmarks, messaging apps, and unorganised folders. Users rarely have a quiet, private digital space that keeps everyday saves easy to capture while protecting sensitive personal memories.',
      solution:
        'LATER brings saving and revisiting into a unified, warm web application combining a digital pinboard, a Connection Wall, and a password-protected Private Space with encrypted attachments. Backed by IndexedDB and LocalStorage, enhanced with link previews and Android Share Target integration, and installable as a Progressive Web App, it keeps personal memories immediate and private.',
      featuresHeading: 'Key Features',
      featuresIntro:
        'Crafted around everyday privacy, local-first storage, and effortless saving across mobile and desktop.',
      features: [
        {
          title: 'Digital pinboard',
          detail:
            'A calm visual space for saving personal memories, important content, and meaningful digital moments.',
        },
        {
          title: 'Connection Wall',
          detail:
            'A dedicated view for organising and revisiting saved connections in a structured, personal layout.',
        },
        {
          title: 'Password-protected Private Space',
          detail:
            'A separate private space protected by a password to keep sensitive memories and entries secluded.',
        },
        {
          title: 'Images, files & attachments',
          detail:
            'Native support for storing images, files, and personal attachments directly alongside saved items.',
        },
        {
          title: 'Link previews for saved URLs',
          detail:
            'Clear previews for saved web links so URLs stay recognisable and effortless to revisit.',
        },
        {
          title: 'IndexedDB & LocalStorage storage',
          detail:
            'Browser-based persistence using IndexedDB and LocalStorage for dependable local data storage.',
        },
        {
          title: 'Private attachment encryption',
          detail:
            'Encryption for private attachments to strengthen privacy for sensitive files stored inside the application.',
        },
        {
          title: 'Android Share Target integration',
          detail:
            'Direct integration with the Android share sheet so users can send links and content straight into LATER.',
        },
        {
          title: 'Installable Progressive Web App (PWA)',
          detail:
            'Installable directly onto a device home screen for fast, focused, app-like everyday access.',
        },
      ],
      verifiedTechnologies: [
        'Progressive Web App (PWA)',
        'IndexedDB',
        'LocalStorage',
        'Private Attachment Encryption',
        'Android Share Target',
      ],
      technologyNote:
        'Lists only verified storage, platform, and privacy capabilities implemented in LATER.',
      learningHeading: 'My Learning',
      learningParagraphs: [
        'Building LATER deepened my understanding of local-first web architecture — balancing IndexedDB for rich attachments and LocalStorage for lightweight state while preserving fast, responsive interactions.',
        'Implementing a password-protected Private Space with private attachment encryption, URL link previews, Android Share Target integration, and PWA installability taught me how thoughtful privacy engineering and restrained interface craft work together to make a personal tool feel trustworthy and calm.',
      ],
      visualSlots: {
        primary: {
          figure: 'Fig. 01',
          title: 'Personal Memory Curation & Privacy Direction',
          caption:
            'Editorial visual representation reflecting LATER’s calm pinboard, archival warmth, and private space ethos.',
          image: '/src/assets/images/project_later_visual_1797354430907.jpg',
          imageAlt:
            'Warm linen pinboard with archival cotton cards, vellum envelopes, and brass key representing LATER',
        },
        secondary: {
          figure: 'Fig. 02',
          title: 'Pinboard, Connection Wall & Private Space',
          caption:
            'Visit the live application to explore the digital pinboard, Connection Wall, link previews, and password-protected Private Space directly.',
          isPlaceholder: true,
        },
      },
    },
  },
  {
    id: 'telos',
    slug: 'telos',
    route: '/projects/telos',
    index: '03',
    name: 'TELOS',
    category: 'Cloud Computing / Cloud Learning / Web Application',
    subtitle: 'Cloud Computing · Cloud Learning · Web App',
    description:
      'TELOS is a cloud-focused learning project built around exploring and understanding cloud computing concepts through a structured learning journey.',
    highlight:
      'An exploration of cloud computing, practical learning and building an understanding of cloud technologies.',
    keyHighlights: [
      'Interactive learning journey & structured cloud learning roadmap',
      'Daily learning logs and streak tracking for steady consistency',
      'Personal dashboard with clear progress analytics',
      'LocalStorage-based progress management with zero backend friction',
    ],
    extendedOverview:
      'TELOS is a cloud-focused learning web application built around exploring and understanding cloud computing concepts through a structured learning journey — combining a cloud roadmap with daily logging, streak tracking, and personal progress analytics.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'localStorage'],
    image: '/src/assets/images/project_telos_visual_1797354431615.jpg',
    imageAlt:
      'Minimalist architectural editorial photograph representing TELOS — stepped warm limestone terraces ascending calmly toward sunlit clouds',
    githubUrl: 'https://github.com/VISHNUPRASAD-24/cloud-journey',
    liveDemoPlaceholder: 'https://telos-demo.example.com',
    caseStudy: {
      pageTitle: 'TELOS – Cloud Computing & Structured Learning Journey',
      category: 'Cloud Computing / Cloud Learning / Web Application',
      shortIntro:
        'A cloud-focused learning project built around exploring and understanding cloud computing concepts through a structured, measurable learning journey.',
      overview:
        'TELOS is a cloud-focused learning web application built to bring clarity and momentum to exploring cloud computing concepts. By pairing a structured cloud learning roadmap with daily learning logs, streak tracking, and a personal progress dashboard, TELOS turns self-directed study into a visible, practical learning journey.',
      problemOrConceptHeading: 'Problem',
      problemOrConcept:
        'Learning cloud computing without a clear structure can quickly feel overwhelming. With wide conceptual ground to cover across cloud fundamentals and services, self-learners often lose direction, struggle to maintain daily consistency, and lack a lightweight way to review how far they have progressed.',
      solution:
        'TELOS addresses this through a personal cloud learning web application that combines a structured roadmap, daily study logging, and lightweight gamification. Running cleanly in the browser with localStorage-based progress management, it makes tracking practical cloud learning immediate and distraction-free.',
      featuresHeading: 'Key Features',
      featuresIntro:
        'Focused on clarity, practical consistency, and visible momentum for independent cloud learners.',
      features: [
        {
          title: 'Interactive learning journey',
          detail:
            'A step-by-step interactive view guiding learners through milestones in a structured sequence.',
        },
        {
          title: 'Cloud learning roadmap',
          detail:
            'A structured breakdown of cloud computing topics to clarify what to study next without guesswork.',
        },
        {
          title: 'Daily learning logs',
          detail:
            'Dedicated daily entries to record study sessions, notes, and completed topics consistently.',
        },
        {
          title: 'Progress analytics',
          detail:
            'Visual summaries helping learners review completion status and study momentum over time.',
        },
        {
          title: 'Streak tracking',
          detail:
            'Lightweight gamification encouraging regular daily habits and steady forward progress.',
        },
        {
          title: 'Personal dashboard',
          detail:
            'A calm central overview bringing active roadmap milestones, streaks, and recent logs together.',
        },
        {
          title: 'Local storage-based progress management',
          detail:
            'Client-side persistence using browser localStorage so progress stays saved across sessions without backend friction.',
        },
      ],
      verifiedTechnologies: ['React', 'Vite', 'Tailwind CSS', 'localStorage'],
      learningHeading: 'My Learning',
      learningParagraphs: [
        'Building TELOS was an exploration of cloud computing, practical learning, and organizing complex technical subjects into a structured progression. Translating broad cloud concepts into clear milestones helped deepen my understanding of cloud technologies.',
        'On the engineering side, implementing daily logs, streak states, and progress analytics with React, Vite, Tailwind CSS, and localStorage sharpened my ability to manage client-side state cleanly and design calm learning interfaces that reward consistency.',
      ],
      visualSlots: {
        primary: {
          figure: 'Fig. 01',
          title: 'Structured Cloud Learning Direction',
          caption:
            'Editorial architectural visual representing TELOS’s layered cloud learning progression and steady upward milestones.',
          image: '/src/assets/images/project_telos_visual_1797354431615.jpg',
          imageAlt:
            'Stepped warm limestone terraces ascending toward sunlit clouds representing TELOS',
        },
        secondary: {
          figure: 'Fig. 02',
          title: 'Daily Learning Logs & Streak Analytics',
          caption:
            'Screenshot placeholder — add actual captures of the daily learning log view, streak tracker, and progress analytics panel.',
          isPlaceholder: true,
        },
      },
    },
  },
  {
    id: 'penguin-game',
    slug: 'penguin-game',
    route: '/projects/penguin-game',
    index: '04',
    name: 'Penguin Adventure',
    category: '3D Antarctic Adventure Game',
    subtitle: '3D Antarctic Adventure Game',
    description:
      'An interactive penguin-themed browser game focused on entertainment, playful interaction, and engaging browser-based gameplay.',
    extendedOverview:
      'Penguin Adventure is a creative interactive browser game focused on fun mechanics, visual charm, and tactile responsiveness — turning a simple concept into a lively playable project.',
    stack: ['Browser-Based Game', 'Interactive Gameplay'],
    image: '/src/assets/images/project_penguin_game_preview_1797165801760.jpg',
    imageAlt:
      'Illustrated game preview of Penguin Adventure featuring a stylized penguin leaping across crisp arctic ice platforms',
    githubUrl: 'https://github.com/VISHNUPRASAD-24/the-penguin-path',
    liveDemoPlaceholder: 'https://penguin-game-demo.example.com',
    caseStudy: {
      pageTitle: 'Penguin Adventure – 3D Antarctic Adventure Game',
      category: '3D Antarctic Adventure Game',
      shortIntro:
        'An interactive penguin-themed browser game focused on entertainment, character charm, and responsive gameplay.',
      overview:
        'Penguin Adventure is an interactive penguin-themed browser game built around lighthearted entertainment and playful browser interaction. The project explores how character personality, responsive feedback, and visual clarity come together to create an enjoyable interactive experience directly in the web browser.',
      problemOrConceptHeading: 'Concept',
      problemOrConcept:
        'A fun, approachable gaming experience built around a penguin character — designed to spark immediate engagement in the browser while exploring interactive storytelling, tactile motion, and playful visual direction.',
      featuresHeading: 'Features',
      featuresIntro:
        'Structured around the core pillars of the actual game implementation. Add live captures and exact implementation notes from the repository in the designated placeholders below.',
      features: [
        {
          title: 'Gameplay Screenshots',
          detail:
            'Placeholder — attach direct gameplay captures showing active play states and environment framing from the live build.',
          isPlaceholder: true,
        },
        {
          title: 'Character Design',
          detail:
            'Centered around a stylized penguin protagonist crafted to remain expressive and immediately readable against icy environments.',
        },
        {
          title: 'Controls',
          detail:
            'Placeholder — document the exact keyboard or touch control mappings verified in the actual game implementation.',
          isPlaceholder: true,
        },
        {
          title: 'Game Mechanics',
          detail:
            'Placeholder — outline the verified scoring, movement, or obstacle mechanics directly from the finished build.',
          isPlaceholder: true,
        },
        {
          title: 'Animations',
          detail:
            'Placeholder — highlight the character motion, transitions, and interactive visual feedback implemented in the game loop.',
          isPlaceholder: true,
        },
      ],
      verifiedTechnologies: ['Web Browser'],
      technologyNote:
        'Only verified project environment details are shown. Add specific languages or libraries once the Penguin Adventure repository is linked.',
      learningHeading: 'My Learning',
      learningParagraphs: [
        'Creating Penguin Adventure was a rewarding exercise in interactive UI design and gameplay experience. Unlike conventional productivity interfaces, games demand immediate visual feedback, clear timing, and intuitive player cues so every interaction feels responsive.',
        'The project strengthened my appreciation for creative development — balancing visual polish, character charm, and technical discipline to craft an experience built purely around enjoyment and play.',
      ],
      visualSlots: {
        primary: {
          figure: 'Fig. 01',
          title: 'Character & Environment Visual Direction',
          caption:
            'Illustrated preview depicting the penguin character and icy visual setting.',
          image:
            '/src/assets/images/project_penguin_game_preview_1797165801760.jpg',
          imageAlt:
            'Penguin Adventure visual preview showing a stylized penguin leaping across arctic ice platforms',
        },
        secondary: {
          figure: 'Fig. 02',
          title: 'Live Gameplay & Controls Capture',
          caption:
            'Screenshot placeholder — add actual gameplay screenshots, HUD details, and animation frames from the live implementation.',
          isPlaceholder: true,
        },
      },
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'AI & Emerging Technologies',
    summary:
      'Grounded in Computer Science (AI & ML) with an active curiosity for applied intelligence and next-generation digital tools.',
    items: [
      'Artificial Intelligence & Machine Learning fundamentals',
      'AI-powered product ideation and exploration',
      'Applying emerging technologies to real-world problems',
      'Evaluating practical use cases for intelligent assistants',
    ],
  },
  {
    index: '02',
    category: 'Development Tools',
    summary:
      'Practical workflow fluency for translating concepts into structured, maintainable digital prototypes and web applications.',
    items: [
      'Modern web application development workflows',
      'Rapid prototyping and iterative building',
      'Version control and collaborative development practices',
      'Interface design refinement and responsive layout craft',
    ],
  },
  {
    index: '03',
    category: 'Product Thinking',
    summary:
      'Approaching every build from the user’s perspective — framing the problem clearly before shaping the experience.',
    items: [
      'Problem discovery and solution framing',
      'User journey and experience mapping',
      'Feature prioritization and MVP scoping',
      'Connecting technical possibilities with everyday utility',
    ],
  },
  {
    index: '04',
    category: 'Communication & Presentation',
    summary:
      'Translating technical concepts and product visions into clear narratives for peers, collaborators, and audiences.',
    items: [
      'Structured storytelling and product pitching',
      'Clear presentation of technical and creative ideas',
      'Collaborative discussion and peer knowledge sharing',
      'Writing concise documentation and concept briefs',
    ],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    index: '01',
    pillar: 'Education',
    title: 'B.E. Computer Science and Engineering (AI & ML)',
    context: 'Academic Pursuit',
    description:
      'Building a strong foundation in computer science, artificial intelligence, and machine learning while connecting theory with hands-on product creation.',
  },
  {
    index: '02',
    pillar: 'Projects',
    title: 'Turning Concepts Into Working Digital Products',
    context: 'DAVIZ · Telos · Penguin Game',
    description:
      'Designing and developing distinct digital experiences across academic AI assistance, gamified cloud learning and career tracking, and interactive play.',
  },
  {
    index: '03',
    pillar: 'Experiments',
    title: 'Exploring Emerging Tools & Interactive Concepts',
    context: 'Ongoing Practice',
    description:
      'Continuously testing new AI workflows, interface patterns, and creative software ideas to sharpen product intuition and discover what makes digital experiences resonate.',
  },
  {
    index: '04',
    pillar: 'Professional Development',
    title: 'Learning, Presenting & Growing as a Product Builder',
    context: 'Communication & Craft',
    description:
      'Developing the discipline to articulate ideas clearly, present concepts with confidence, and collaborate effectively on technology-driven solutions.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/VISHNUPRASAD-24',
    href: 'https://github.com/VISHNUPRASAD-24',
    note: 'Open GitHub profile in a new tab',
    isExternal: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/vishnu-prasad-0247562ba',
    href: 'https://www.linkedin.com/in/vishnu-prasad-0247562ba',
    note: 'Open LinkedIn profile in a new tab',
    isExternal: true,
  },
  {
    id: 'email',
    label: 'Email',
    displayValue: 'vixnupraxad2409@gmail.com',
    href: 'mailto:vixnupraxad2409@gmail.com',
    note: 'Open your default email application',
    isExternal: false,
    isPlaceholder: false,
  },
];
