/* ------------------------------------------------------------------
   Types
------------------------------------------------------------------- */
export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  facebook: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  /** Short neutral sentence shown on the active category card. */
  description: string;
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
  /** Short monochrome mark shown in the ticket logo tile, e.g. "IBM" or "G". */
  logoText: string;
  /** Optional path to a monochrome logo in public/, shown instead of logoText. */
  logoImage?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  repoUrl: string;
}

export interface SectionCopy {
  /** Small red uppercase mono label above the heading. */
  label: string;
  heading: string;
  subtext?: string;
}

export type InterestKey = 'games' | 'animation' | 'moviesTv';

export interface PersonalItem {
  id: string;
  title: string;
  genre: string;
  note: string;
  /** Image path under /public, e.g. /media/games/game-1.jpg */
  image: string;
}

/** A row in a "Plan to Play" / "Plan to Watch" list. */
export interface PlanItem {
  id: string;
  title: string;
  note: string;
  /** Optional status pill shown on the right of the row. */
  tag?: string;
}


/** Small red labels above the two columns of each interest section. */
export interface PersonalColumns {
  favorites: string;
  planToPlay: string;
  planToWatch: string;
}

export interface Quote {
  text: string;
  author: string;
}

/* "Others" section */
export type OthersKey = 'photography' | 'languages' | 'books';

export interface PhotoItem {
  id: string;
  title: string;
  caption: string;
  /** Path under /public, e.g. /photography/photo-1.webp */
  src: string;
}

export type LanguageLevel = 'native' | 'fluent' | 'learning';

export interface LanguageItem {
  id: string;
  name: string;
  level: LanguageLevel;
  /** 0 to 100. Drives the width of the proficiency bar. */
  proficiency: number;
}

export type BookStatus = 'reading' | 'finished' | 'want-to-read';

export interface BookItem {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
}

export interface OthersContent {
  /** Heading block for the whole "Others" section. */
  copy: SectionCopy;
  /** Sub-heading for each of the three subsections. */
  sections: Record<OthersKey, SectionCopy>;
  levelLabels: Record<LanguageLevel, string>;
  statusLabels: Record<BookStatus, string>;
  photography: PhotoItem[];
  languages: LanguageItem[];
  books: BookItem[];
}

export interface PersonalContent {
  /** Small red label above the page h1. */
  label: string;
  /** Page h1. */
  heading: string;
  intro: string;
  /** Heading block for the interests area. */
  interests: SectionCopy;
  /** Heading block for each interest category. */
  sections: Record<InterestKey, SectionCopy>;
  columns: PersonalColumns;
  games: PersonalItem[];
  animation: PersonalItem[];
  moviesTv: PersonalItem[];
  planToPlay: PlanItem[];
  planToWatchAnimation: PlanItem[];
  planToWatchMoviesTv: PlanItem[];
  others: OthersContent;
  quote: Quote;
}

export type ContactLineAction = 'call' | 'whatsapp';

export interface ContactLine {
  id: string;
  label: string;
  value: string;
  href: string;
  /** When set, the row shows an action link instead of the copy button. */
  action?: ContactLineAction;
}

export interface ContactFormErrors {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  /** Use {min} as a placeholder for the minimum length. */
  messageTooShort: string;
}

export interface ContactFormCopy {
  heading: string;
  labels: {
    name: string;
    email: string;
    message: string;
    honeypot: string;
  };
  placeholders: {
    name: string;
    email: string;
    message: string;
  };
  submit: string;
  /** Screen-reader status text while the form is sending. */
  submitting: string;
  minMessageLength: number;
  errors: ContactFormErrors;
  success: {
    title: string;
    body: string;
    reset: string;
  };
  /** Shown when the request fails or the endpoint returns a non-2xx status. */
  error: {
    title: string;
    body: string;
    retry: string;
  };
  /** Shown when no endpoint is configured and the mailto fallback is used. */
  fallback: {
    title: string;
    body: string;
    action: string;
    /** Mail subject. {name} is replaced with the sender's name. */
    subject: string;
  };
}

export interface ContactContent {
  labels: {
    eyebrow: string;
    heading: string;
    available: string;
    currentPosition: string;
    directLines: string;
    from: string;
    languages: string;
  };
  currentPosition: string;
  directLines: ContactLine[];
  /** Phone number in international digits: country code first, no +, no leading 0, no dashes. */
  phoneInternational: string;
  /** Accessible labels for the direct-line action links. */
  actionLabels: {
    call: string;
    whatsapp: string;
  };
  from: string;
  languages: string[];
  availableForHire: boolean;
  formIntro: string;
  /** Accessible label prefix for the copy buttons, e.g. "Copy Email". */
  copyLabel: string;
  /** Screen-reader confirmation after copying. */
  copiedLabel: string;
  /** Label shown on the status card when availableForHire is false. */
  unavailableLabel: string;
  availabilityNote: string;
  form: ContactFormCopy;
}

export type PageKey = 'professional' | 'personal' | 'contact';

export interface PageMeta {
  path: string;
  navLabel: string;
  title: string;
  description: string;
}

export type SectionKey =
  | 'education'
  | 'experience'
  | 'skills'
  | 'certifications'
  | 'projects';

export interface UiStrings {
  skipToContent: string;
  viewCv: string;
  contact: string;
  featuredProjects: string;
  previousProject: string;
  nextProject: string;
  goToItem: string;
  code: string;
  viewCredential: string;
  verified: string;
  footerNote: string;
}

export interface SiteContent {
  hero: {
    flipRole: string[];
  };
  statLabels: {
    age: string;
    yearsExp: string;
    projectsDone: string;
  };
  name: string;
  handle: string;
  role: string;
  /** One-line status on the profile card. Leave empty to hide it. */
  status: string;
  bio: string;
  age: string;
  yearsExp: string;
  projectsDone: string;
  socials: SocialLinks;
  cvUrl: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  certifications: Certification[];
  projects: Project[];
  personal: PersonalContent;
  contact: ContactContent;
  sections: Record<SectionKey, SectionCopy>;
  ui: UiStrings;
}

/* ------------------------------------------------------------------
   Pages (routes, nav labels, and document titles)
------------------------------------------------------------------- */
export const pages: Record<PageKey, PageMeta> = {
  professional: {
    path: '/',
    navLabel: 'Professional',
    title: 'Muhammad Hamza — AI/ML Engineer',
    description: 'Muhammad Hamza is an AI/ML engineer and Flutter Developer building scalable, efficient digital solutions through machine learning, software development, and creative problem-solving.',
  },
  personal: {
    path: '/personal',
    navLabel: 'Personal',
    title: 'Personal — Muhammad Hamza',
    description: 'Explore Muhammad Hamza’s interests beyond engineering, from games and animation to films, photography, languages, and books that shape his creative perspective.',
  },
  contact: {
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact — Muhammad Hamza',
    description: 'Contact Muhammad Hamza, an AI/ML engineer and computer science student, to discuss machine learning, software development, collaborations, or new opportunities.',
  },
};

export const pageList: PageMeta[] = [
  pages.professional,
  pages.personal,
  pages.contact,
];

/* ------------------------------------------------------------------
   Content. Every value below is a placeholder: replace anything in [brackets].
------------------------------------------------------------------- */
export const content: SiteContent = {
  hero: {
    flipRole: ['AI/ML', 'Engineer'],
  },
  statLabels: {
    age: 'AGE',
    yearsExp: 'YEARS EXP',
    projectsDone: 'PROJECTS DONE',
  },
  name: 'Muhammad Hamza',
  handle: '@muhammadhamza-7035',
  role: 'AI/ML Engineer',
  status: 'Online',
  bio: "Hello I'm a passionate AI engineer and Flutter Developer dedicated to building scalable and efficient digital solutions. I blend technical precision with creative problem-solving.",

  // Stats. Replace with plain numbers as strings, e.g. "24".
  age: '24',
  yearsExp: '03+',
  projectsDone: '05',

  socials: {
    github: 'https://github.com/MuhammadHamza-7035',
    linkedin: 'https://www.linkedin.com/in/muhammad-hamza-5cs/',
    instagram: 'https://www.instagram.com/hamzaali_8',
    facebook: 'https://www.facebook.com/muhammad.hamza.759834',
  },

  cvUrl: '/MuhammadHamza_CV.pdf',

  education: [
    {
      id: 'edu-1',
      institution: 'University of Engineering and Technology, Peshawar',
      degree: 'BS Computer Science',
      period: '2024 - 2028',
      description: 'Doing my undergraduate studies in computer science, focusing on software development, algorithms, and data structures.',
    },
    {
      id: 'edu-2',
      institution: 'Peshawar Model Degree College',
      degree: 'FSc Pre-Medical',
      period: '2022 - 2024',
      description: 'Completed my intermediate education with a focus on science and medical subjects, preparing for further studies in computer science or Medical Field.',
    },
    {
      id: 'edu-3',
      institution: 'Peshawar Model School Boys 3',
      degree: 'SSC',
      period: '2020 - 2022',
      description: 'Completed my secondary education with a focus on science and mathematics.',
    },
  ],

  experience: [
    {
      id: 'exp-1',
      company: 'Horquva',
      role: 'AI/ML Intern',
      period: 'July 2026 - October 2026',
      location: 'Remote',
      summary: 'As an AI/ML intern at Horquva, I worked on developing and implementing machine learning models to solve real-world problems.',
      highlights: [
        'Engineered organizational simulation models and forecasting algorithms for the Enterprise Ontology Platform.',
        'Designed and implemented strict data contracts and core simulation logic using Pydantic to ensure robust and scalable platform architecture',
        'Authored detailed technical implementation plans and contributed to the platforms development through consistent code reviews and pull requests.',
      ],
    },
    {
      id: 'exp-2',
      company: 'CETQAP',
      role: 'PkTron Ambassador',
      period: 'July 2026 - September 2026',
      location: 'Remote',
      summary: 'As a PkTron Ambassador, I promoted awareness and engagement in emerging technologies, contributing to community building initiatives and supporting the growth of the PkTron community.',
      highlights: [
        'Selected as an Ambassador to promote awareness and engagement in emerging technologies in collaboration with CETQAP.',
        'Successfully fulfilled all program requirements and community building initiatives, earning the Certificate.',
        'Promoted and supported the growth of the PkTron community through various outreach and engagement activities.',
      ],
    },
    // Can add more when needed
  ],

  skills: [
    {
      id: 'skills-1',
      label: 'Programming Languages',
      description: 'Programming in C & C++, Python, JavaScript, Java, and Dart.',
      tags: ['C & C++', 'Python', 'JavaScript', 'Java', 'Dart'],
    },
    {
      id: 'skills-2',
      label: 'Machine Learning Libraries',
      description:
        'Data analysis and plotting with Pandas, Numpy, Scikit-learn, Seaborn, and Matplotlib.',
      tags: ['Pandas', 'Numpy', 'Matplotlib', 'Scikit-learn', 'Seaborn'],
    },
    {
      id: 'skills-3',
      label: 'Artificial Intelligence',
      description:
        'Building with Agentic AI, RAG, GenAI, and Foundationas and Schema Development.',
      tags: ['Agentic AI', 'RAG', 'GenAI', 'Foundationas and Schema Development'],
    },
    {
      id: 'skills-4',
      label: 'Mobile Development',
      description:
        'Flutter apps built with Riverpod, Clean Architecture, and MVVM, designed in Figma.',
      tags: ['Flutter', 'Riverpod', 'Figma', 'Clean Architecture', 'MVVM'],
    },
    {
      id: 'skills-5',
      label: 'Backend, Cloud & APIs',
      description:
        'Backends on Firebase, Supabase, and FastAPI, connected through REST APIs.',
      tags: ['Firebase', 'Supabase', 'FastAPI', 'REST APIs'],
    },
    {
      id: 'skills-6',
      label: 'DevOps, CI/CD & Version Control',
      description:
        'Docker and Linux environments, with CI/CD through Git and Github.',
      tags: ['Docker', 'Linux', 'CI/CD', 'Git', 'Github'],
    },
  ],

  certifications: [
    {
      id: 'cert-1',
      title: 'IBM AI Engineering',
      issuer: 'IBM',
      year: '2025',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/15KBDKHYD4PP',
      logoText: 'IBM',
    },
    {
      id: 'cert-2',
      title: 'IBM AI Developer',
      issuer: 'IBM',
      year: '2025',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/QNI9DZ0M95D5',
      logoText: 'IBM',
    },
    {
      id: 'cert-3',
      title: 'Crash Course on Python',
      issuer: 'Google',
      year: '2025',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/P71QSV6WUR9Q',
      logoText: 'G',
    },
    {
      id: 'cert-4',
      title: 'Data Analytics Foundations',
      issuer: 'IBM',
      year: '2025',
      credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/KDY31EKPWTPN',
      logoText: 'IBM',
    },
  ],

  projects: [
    {
      id: 'project-1',
      title: 'SyncLeaf: A Field Data Collection App',
      description: 'An offline-first form builder and field data collection app, built with Flutter for healthcare workers and field researchers who work with unreliable internet',
      tags: ['Flutter', 'Dart', 'Firebase'],
      repoUrl: 'https://github.com/MuhammadHamza-7035/SyncLeaf',
      image: '/images/p4.jpg',
    },
    {
      id: 'project-2',
      title: 'Gaming Benchmark Estimator',
      description: 'A small project that estimates the performance of gaming benchmarks using machine learning techniques. It analyzes various parameters and predicts the expected benchmark scores for different hardware configurations.',
      tags: ['Python', 'ML','Numpy', 'Pandas', 'Scikit-learn', 'Matplotlib'],
      repoUrl: 'https://github.com/MuhammadHamza-7035/Gaming-Benchmark-Estimator',
      image: '/images/p1.jpg',
    },
    {
      id: 'project-3',
      title: 'Movie WatchList App',
      description: 'University Project for Database Management System using Python and MySQL',
      tags: ['MySQL', 'Python', 'Flask'],
      repoUrl: 'https://github.com/MuhammadHamza-7035/MovieWatchlist-App',
      image: '/images/p2.webp',
    },
    {
      id: 'project-4',
      title: 'Artistic Style MediaPlayer',
      description: 'University Project for java. A simple media player having artistic style.',
      tags: ['Java', 'JavaFX', 'UI/UX'],
      repoUrl: 'https://github.com/MuhammadHamza-7035/Artistic-Music-Player',
      image: '/images/p3.webp',
    },
  ],

  personal: {
    label: 'Personal',
    heading: 'Beyond the Code',
    intro: 'An exploration of the quiet moments, the high peaks, and the stories told between the lines of a terminal window.',
    interests: {
      label: 'Off the clock',
      heading: 'Interests',
    },
    sections: {
      games: { label: 'Play', heading: 'Games' },
      animation: { label: 'Watch', heading: 'Animation' },
      moviesTv: { label: 'Screen', heading: 'Movies and TV Series' },
    },
    columns: {
      favorites: 'FAVORITES',
      planToPlay: 'PLAN TO PLAY',
      planToWatch: 'PLAN TO WATCH',
    },
    games: [
      { id: 'game-1', title: 'Dark Souls Trilogy', genre: 'Soulsborne', note: 'Loved the Challenge', image: '/media/games/G1.jpeg' },
      { id: 'game-2', title: 'Sekiro', genre: 'Action-Adventure', note: 'The combat is intense and rewarding', image: '/media/games/G2.jpg' },
      { id: 'game-3', title: 'Hollow Knight and Silksong', genre: 'Metroidvania', note: 'The atmosphere is captivating', image: '/media/games/G3.jpg' },
      { id: 'game-4', title: 'Witcher 3 Wild Hunt', genre: 'RPG', note: 'The story is engaging and well-developed', image: '/media/games/G4.jpg' },
    ],
    animation: [
      { id: 'anim-1', title: 'Naruto', genre: 'Shounen', note: 'Compelling Story', image: '/media/animation/A1.jpg' },
      { id: 'anim-2', title: 'Arcane', genre: 'Animation', note: 'Stunning Animation and Story', image: '/media/animation/A2.jpg' },
      { id: 'anim-3', title: 'Cowboy Bebop', genre: 'Space Opera', note: 'Classic Animation', image: '/media/animation/A3.png' },
      { id: 'anim-4', title: "Howl's Moving Castle", genre: 'Fantasy', note: 'Beautiful and Heart Warming', image: '/media/animation/A4.png' },
    ],
    moviesTv: [
      { id: 'mtv-1', title: 'The Mentalist', genre: 'Crime Drama', note: 'Great Mystery Crime Drama', image: '/media/movies-tv/M1.jpg' },
      { id: 'mtv-2', title: 'Lord of the Rings Trilogy', genre: 'Fantasy', note: 'Epic Adventure', image: '/media/movies-tv/M2.webp' },
      { id: 'mtv-3', title: 'Dark', genre: 'Crime Thriller', note: 'Intense and Thought-Provoking', image: '/media/movies-tv/M3.webp' },
      { id: 'mtv-4', title: 'Harry Potter', genre: 'Fantasy', note: 'Magical and Entertaining', image: '/media/movies-tv/M4.webp' },
    ],
    planToPlay: [
      { id: 'plan-play-1', title: 'Outer Wilds', note: 'Complex Story'},
      { id: 'plan-play-2', title: 'Phantom Blade Zero', note: 'Amazing Action'},
      { id: 'plan-play-3', title: 'Bloodborne', note: 'Unique World'},
      { id: 'plan-play-4', title: 'Katana Zero', note: 'Intense and Challenging'},
      { id: 'plan-play-5', title: 'Resident Evil', note: 'Horror and Survival'},
      { id: 'plan-play-6', title: 'Blue Prince', note: 'Action and Adventure' },
      { id: 'plan-play-7', title: 'Crimson Desert', note: 'Adeventure and Exploration' },
      { id: 'plan-play-8', title: 'Demon Souls', note: 'Challenging Soulsborne' },
    ],
    planToWatchAnimation: [
      { id: 'plan-anim-1', title: 'Samurai Champloo', note: 'Unique Style and Story' },
      { id: 'plan-anim-2', title: 'Cyberpunk Edgerunners Season 2', note: 'Futuristic and Gritty'},
      { id: 'plan-anim-3', title: 'Wildwood', note: 'Laika Studio best work' },
      { id: 'plan-anim-4', title: 'The Iron Giant', note: 'Classic' },
      { id: 'plan-anim-5', title: 'Legend of Vox Machina', note: 'Interesting' },
      { id: 'plan-anim-5', title: 'Monster', note: 'Exceptional Story' },
      { id: 'plan-anim-5', title: 'Coyote vs. Acme', note: 'Funny and Faithful to the Classics' },
      { id: 'plan-anim-5', title: 'Ray Gunn', note: 'Beautiful Animation and Interesting Story' },
    ],
    planToWatchMoviesTv: [
      { id: 'plan-mtv-1', title: 'The Mandalorian', note: 'Great Star Wars Content'},
      { id: 'plan-mtv-2', title: 'Godzilla minus one', note: 'Unique take on the classic monster' },
      { id: 'plan-mtv-3', title: 'House', note: 'Medical Drama' },
      { id: 'plan-mtv-4', title: 'The Office', note: 'Comedy' },
      { id: 'plan-mtv-5', title: 'Better Call Saul', note: 'Character Development' },
      { id: 'plan-mtv-6', title: 'The Host', note: 'Sci-Fi Thriller' },
    ],
    others: {
      copy: {
        label: 'OTHERS',
        heading: 'More About Me',
      },
      sections: {
        photography: { label: 'Capture', heading: 'Photography' },
        languages: { label: 'Speak', heading: 'Languages' },
        books: { label: 'Read', heading: 'Books' },
      },
      levelLabels: {
        native: 'Native',
        fluent: 'Fluent',
        learning: 'Learning',
      },
      statusLabels: {
        reading: 'Reading',
        finished: 'Finished',
        'want-to-read': 'Want to Read',
      },
      // Add your images to public/photography/ using these file names, or edit the paths.
      photography: [
        { id: 'photo-1', title: 'Kashmir Point', caption: '', src: '/photography/photo-1.webp' },
        { id: 'photo-2', title: 'Forest and Hills', caption: '', src: '/photography/photo-2.webp' },
        { id: 'photo-3', title: 'Pipeline Track', caption: '', src: '/photography/photo-3.webp' },
        { id: 'photo-4', title: 'Beautiful Hills', caption: '', src: '/photography/photo-4.webp' },
        { id: 'photo-5', title: 'Murre Road', caption: '', src: '/photography/photo-5.webp' },
        { id: 'photo-6', title: 'Clouds', caption: '', src: '/photography/photo-6.webp' },
        { id: 'photo-7', title: 'Church in Fog', caption: '', src: '/photography/photo-7.webp' },
        { id: 'photo-8', title: 'Small Waterfall', caption: '', src: '/photography/photo-8.webp' },
        { id: 'photo-9', title: 'View from a Restaurant', caption: '', src: '/photography/photo-9.webp' },
      ],
      // proficiency is a placeholder number from 0 to 100.
      languages: [
        { id: 'lang-1', name: 'Pashto', level: 'native', proficiency: 100 },
        { id: 'lang-2', name: 'Urdu', level: 'native', proficiency: 100 },
        { id: 'lang-3', name: 'English', level: 'fluent', proficiency: 90 },
        { id: 'lang-4', name: 'Russian', level: 'learning', proficiency: 30 },
      ],
      books: [
        { id: 'book-1', title: 'Atomic Habits', author: 'James Clear', status: 'finished' },
        { id: 'book-2', title: 'How Nations Fall', author: 'Niall Ferguson', status: 'reading' },
        { id: 'book-3', title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey', status: 'want-to-read' },
        { id: 'book-4', title: 'The Art of War', author: 'Sun Tzu', status: 'reading' },
        { id: 'book-5', title: 'Deep Work', author: 'Cal Newport', status: 'want-to-read' },
      ],

    },
    quote: {
      text: 'A fool who knows he is a fool is wiser than a fool who thinks himself wise.',
      author: 'Some Author',
    },
  },

  contact: {
    labels: {
      eyebrow: 'INQUIRIES',
      heading: 'LET’S WORK.',
      available: 'Available for Hire',
      currentPosition: 'CURRENT POSITION',
      directLines: 'DIRECT LINES',
      from: 'FROM',
      languages: 'LANGUAGE',
    },
    currentPosition: 'CS Student at UET Peshawar',
    directLines: [
      {
        id: 'line-email',
        label: 'Email',
        value: 'muhammadhamza6191619@gmail.com',
        href: 'mailto:muhammadhamza6191619@gmail.com',
      },
      {
        id: 'line-phone',
        label: 'Phone',
        value: '0333-9818689',
        href: 'tel:0333-9818689',
        action: 'call',
      },
      {
        id: 'line-chat',
        label: 'WhatsApp',
        value: '0333-9818689',
        href: 'https://wa.me/923339818689',
        action: 'whatsapp',
      },
    ],
    phoneInternational: '923339818689',
    actionLabels: {
      call: 'Call 0333-9818689',
      whatsapp: 'Message on WhatsApp (opens in a new tab)',
    },
    from: 'Peshawar, Pakistan',
    languages: ['English', 'Urdu', 'Pashto'],
    availableForHire: true,
    formIntro: "I'm currently accepting new projects and collaborations. Drop a line and let's build something exceptional.",
    copyLabel: 'Copy',
    copiedLabel: 'Copied to clipboard',
    unavailableLabel: 'Not currently available',
    availabilityNote: 'Open to AI/ML engineering roles and full-stack development projects.',
    form: {
      heading: 'Get in Touch',
      labels: {
        name: 'NAME',
        email: 'EMAIL ADDRESS',
        message: 'CONTENT',
        honeypot: 'Company',
      },
      placeholders: {
        name: 'Your name',
        email: 'you@example.com',
        message: 'Tell me about your project or question',
      },
      submit: 'Send message',
      submitting: 'Sending your message',
      minMessageLength: 10,
      errors: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please write a message.',
        messageTooShort: 'Your message needs at least {min} characters.',
      },
      success: {
        title: 'Message sent',
        body: 'Your message was sent successfully. I will get back to you as soon as possible.',
        reset: 'Send another message',
      },
      error: {
        title: 'Message not sent',
        body: 'Something went wrong while sending your message. Check your connection and try again.',
        retry: 'Try again',
      },
      fallback: {
        title: 'Email draft ready',
        body: 'This form is not connected to a server yet, so I opened your email app with your message ready to send. If nothing opened, use the button below.',
        action: 'Open email app',
        subject: 'Portfolio message from {name}',
      },
    },
  },

  sections: {
    education: {
      label: 'Background',
      heading: 'Education',
    },
    experience: {
      label: 'Career',
      heading: 'My Experience',
    },
    skills: {
      label: 'Toolkit',
      heading: 'Core Skills',
    },
    certifications: {
      label: 'Credentials',
      heading: 'Certifications',
    },
    projects: {
      label: 'Selected work',
      heading: 'Featured Projects',
    },
  },

  ui: {
    skipToContent: 'Skip to content',
    viewCv: 'VIEW CV',
    contact: 'Contact',
    featuredProjects: 'Featured projects',
    previousProject: 'Previous project',
    nextProject: 'Next project',
    goToItem: 'Go to {item}',
    code: 'Code',
    viewCredential: 'View credential',
    verified: 'Verified',
    footerNote: 'All rights reserved.',
  },
};
