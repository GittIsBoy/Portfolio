export const PORTFOLIO_PROFILE = {
  worldTitle: 'Porfolio Of Sigit Wa',
  tagline: 'Explore my world, discover my work.',
  name: 'Sigit Wahab Albi',
  title: 'Junior Programmer | Unity Developer',
  alternativeTitle: 'C# Programmer | Unity Developer',
  location: 'Pangandaran, West Java, Indonesia',
  email: 'sigitwahaba@gmail.com',
  whatsappUrl:
    'https://wa.me/6282258523573?text=Hi%20Sigit,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/sigit-wahab-albi-b3736b288',
  github: 'https://github.com/GittIsBoy',
  existingPortfolio: 'https://sigit-wa-portofolio.pages.dev/',
  summary:
    'Junior Programmer with a strong focus on Unity development and C# programming. Experienced in developing interactive simulation applications, implementing application and gameplay systems, building user interfaces, integrating applications with Web APIs, and troubleshooting performance issues. Also familiar with backend web development using PHP, Laravel, JavaScript, and MySQL through personal projects.',
};

export const WORK_EXPERIENCE = {
  company: 'PT Savana Madani Teknologi',
  employmentStatus: 'Staff',
  position: 'Junior Programmer (Unity Developer)',
  department: 'Information Technology',
  period: '5 May 2025 – December 2026',
  overview:
    'Worked as a staff programmer in the Information Technology Department developing Unity-based 2D and 3D simulation applications using C#. Contributed directly to six projects from system implementation through application logic, UI, gameplay features, debugging, and performance optimization.',
  responsibilities: [
    'Developed interactive 2D and 3D simulation applications using Unity and C#.',
    'Implemented application systems, gameplay logic, user interactions, and UI.',
    'Built simulation flows based on project requirements and operational scenarios.',
    'Integrated Unity applications with Web APIs using UnityWebRequest for authentication, practicum workflows, and score submission (Logistic Application, ODOL, Rekayasa Lalu Lintas, and Ticket Passengers).',
    'Implemented multiplayer lobby flow and networking using Mirror Networking specifically for the Beer Game module.',
    'Debugged application behavior, investigated issues, and improved application performance.',
  ],
};

export const PROFESSIONAL_PROJECTS = [
  {
    id: 'logistic-application',
    title: 'Logistic Application',
    category: 'Multi-Module Logistics Training Simulation',
    description:
      'A main Unity simulation project containing four distinct modules for port and supply-chain training, integrated with Web APIs via UnityWebRequest for login, practicum workflows, and score submission.',
    responsibilities: [
      'Implemented Unity and C# application logic, UI, and simulation interactions across modules.',
      'Integrated Web APIs via UnityWebRequest for authentication, data retrieval, and score submission.',
      'Implemented the Beer Game multiplayer lobby flow and networked gameplay using Mirror Networking (Beer Game module only).',
    ],
    modules: [
      {
        name: 'Stowage Planning',
        detail:
          'Developed a container stowage planning simulation where users arrange container loading and discharging based on vessel schedule information (ET/ETD) and container classifications.',
        screenshot:
          'https://drive.google.com/thumbnail?id=15H9L2n0YdU2V-77shutK52_NanDjYnUq&sz=w1000',
        demoUrl:
          'https://drive.google.com/file/d/1hLwfAA9KMmASaBiFrblyl9hvNsloSawh/view?usp=sharing',
      },
      {
        name: 'Yard Planning',
        detail:
          'Built a yard planning simulation that allows users to organize container placement in a storage-yard environment.',
        screenshot:
          'https://drive.google.com/thumbnail?id=1Dvkua-bgyhcdR-epAWlqhwgHix6LrIfj&sz=w1000',
        demoUrl:
          'https://drive.google.com/file/d/1bvIbXAUGgwJ-iGwXhDm9ZOzapHYtWUHX/view?usp=sharing',
      },
      {
        name: 'Supply Chain Network',
        detail:
          'Developed an interactive supply-chain network simulation representing a supply-chain network and its related activities.',
        screenshot:
          'https://drive.google.com/thumbnail?id=1BKSWWbiEkTdNydXwmNKJP_YFfA6Sprcm&sz=w1000',
        demoUrl:
          'https://drive.google.com/file/d/1GKMKXtyMMHT9I9TCcV0DPzJTqY_iQkPJ/view?usp=sharing',
      },
      {
        name: 'Beer Game',
        detail:
          'Implemented the Beer Game multiplayer flow, including lobby functionality and networked gameplay using Mirror Networking.',
        screenshot:
          'https://drive.google.com/thumbnail?id=1ZBsd3Em97wE9lMBEXXrBydA33k0QPAzM&sz=w1000',
        demoUrl:
          'https://drive.google.com/file/d/1UsDbYP58qEJTvhWXPAH0CmDSETAFqRT9/view?usp=sharing',
      },
    ],
    technologies: [
      'Unity',
      'C#',
      'UnityWebRequest',
      'Web APIs',
      'Mirror Networking (Beer Game only)',
    ],
    screenshot: '/Images/Logistic Application.png',
  },
  {
    id: 'odol',
    title: 'ODOL — Over Dimension Over Loading',
    category: 'Vehicle Inspection Simulation',
    description:
      'Developed an interactive port vehicle inspection simulation for Over Dimension Over Loading (ODOL), integrating the Unity application with Web APIs to support its practicum workflow and scoring.',
    responsibilities: [
      'Developed the simulation application, inspection interaction flow, application logic, and UI.',
      'Integrated the application with Web APIs for practicum data and scoring workflows.',
      'Performed debugging and performance improvements.',
    ],
    technologies: ['Unity', 'C#', 'UnityWebRequest', 'Web APIs'],
    screenshot: '/Images/ODOL (Over Dimension Over Load).png',
    demoUrl:
      'https://drive.google.com/file/d/1OzG0NsBcY6IquktuqPbn2QIuGavHJULn/view?usp=sharing',
  },
  {
    id: 'rekayasa-lalu-lintas',
    title: 'Rekayasa Lalu Lintas',
    category: '2D Traffic Flow Simulation',
    description:
      'Built a 2D traffic-flow simulation representing vehicle movement in a rest-area environment, with Web API integration for practicum-related workflows and score submission.',
    responsibilities: [
      'Developed the 2D traffic-flow simulation, application logic, and user interactions.',
      'Integrated the application with Web APIs for practicum data and scoring.',
      'Performed debugging and performance improvements.',
    ],
    technologies: ['Unity', 'C#', '2D Simulation', 'UnityWebRequest', 'Web APIs'],
    screenshot: '/Images/Rekayasa Lalulintas.png',
    demoUrl:
      'https://drive.google.com/file/d/10BXEZAc3YDXPqRkWGwVVPoixB8zRspxn/view?usp=sharing',
  },
  {
    id: 'ticket-passengers',
    title: 'Ticket Passengers',
    category: 'Ticket Validation Simulation',
    description:
      'Developed a passenger ticket inspection simulation where users review approximately 10–50 tickets and decide whether each ticket should be accepted or rejected. Integrated the application with Web APIs for practicum workflows and scoring.',
    responsibilities: [
      'Developed the ticket-inspection simulation flow and accept/reject decision interaction.',
      'Implemented application logic and UI, and integrated Web APIs for practicum data and scoring.',
      'Performed debugging and performance improvements.',
    ],
    technologies: ['Unity', 'C#', 'UnityWebRequest', 'Web APIs'],
    screenshot: '/Images/Ticket Passengers.png',
    demoUrl:
      'https://drive.google.com/file/d/1jTdkfH47-8dhO1JuQmhr4WjnwKptORtb/view?usp=sharing',
  },
  {
    id: 'port-harbour',
    title: 'Port Harbour',
    category: 'Interactive 3D Port Visualization',
    description:
      'Created an interactive 3D visualization of port facilities and buildings in Bakauheni, featuring free camera navigation and clickable location labels that guide the camera focus. (Standalone visualization without Web API integration.)',
    responsibilities: [
      'Built the 3D Bakauheni port environment and building visualization.',
      'Implemented free camera movement and clickable labels that focus the camera on selected locations.',
    ],
    technologies: ['Unity', 'C#', '3D Visualization', 'Camera Controls'],
    screenshot: '/Images/Port Harbour.png',
    demoUrl:
      'https://drive.google.com/file/d/1Gwuh0d2HHFwdyR092WEvhap4ScT3Ffd5/view?usp=sharing',
  },
  {
    id: 'vtcv',
    title: 'VTCV',
    category: 'Maritime Route Visualization',
    description:
      'Developed a vessel-route visualization in Unity to represent maritime routes, including Merak–Bakauheni and Palembang. (Standalone visualization without Web API integration.)',
    responsibilities: [
      'Developed vessel-route visualization in Unity representing maritime shipping routes.',
    ],
    technologies: ['Unity', 'C#', '3D Visualization'],
    screenshot: '/Images/VTCV.png',
    demoUrl:
      'https://drive.google.com/file/d/1K7zTQ6xjsFyQzAHxf7Be8hRDL0BC-bTk/view?usp=sharing',
  },
];

export const PERSONAL_PROJECT = {
  id: 'movara',
  title: 'MOVARA',
  category: 'Personal Web Project',
  website: 'https://movara.fun',
  description:
    'Built MOVARA, a personal film and series discovery/streaming-style web project using PHP, Laravel, JavaScript, and MySQL, separate from employment projects at PT Savana Madani Teknologi. Features automated content synchronization workflows and TMDB metadata integration.',
  technologies: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'Git'],
};

export const EDUCATION = {
  school: 'SMKN 1 Padaherang',
  program: 'Software Engineering (Rekayasa Perangkat Lunak / RPL)',
  period: '2023–2025',
};

export const CERTIFICATE = {
  title: 'Gameseed 2024 — Certificate of Participation',
  organizer:
    'Organized by Asosiasi Game Indonesia (AGI) and Indie Games Group Indonesia.',
};

export const LANGUAGES = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'Basic' },
];

export const TECHNICAL_SKILLS = {
  languages: ['C#', 'PHP', 'JavaScript'],
  gameDevelopment: [
    'Unity',
    'Gameplay & Application Logic',
    'Interactive 2D & 3D Simulations',
    'UI Implementation',
    'Camera Controls & Interaction Systems',
  ],
  networkingAndIntegration: [
    'REST API Integration',
    'JSON Data Handling',
    'UnityWebRequest',
    'Mirror Networking (Beer Game module)',
  ],
  backendAndTools: [
    'Laravel',
    'MySQL',
    'Git',
    'Debugging & Troubleshooting',
    'Performance Optimization',
  ],
};

export const ISLAND_ZONES = [
  {
    id: 'spawn-hub',
    name: 'Spawn Hub',
    subtitle: 'Introduction & Resume',
    position: [0, 0, 10],
    color: '#F97316',
  },
  {
    id: 'technical-skills',
    name: 'Technical Skills',
    subtitle: 'Unity, C#, APIs, Backend & Tools',
    position: [-11.5, 0, 1.5],
    color: '#38BDF8',
  },
  {
    id: 'project-zone',
    name: 'Project Zone',
    subtitle: '6 Professional Unity Projects',
    position: [0, 0, -10.5],
    color: '#F97316',
  },
  {
    id: 'personal-lab',
    name: 'Personal Lab',
    subtitle: 'MOVARA Web Project',
    position: [11.5, 0, 1.5],
    color: '#A855F7',
  },
  {
    id: 'achievement-contact',
    name: 'Achievement & Contact',
    subtitle: 'Education, Certificate & Contact',
    position: [8, 0, 9.5],
    color: '#22C55E',
  },
];

// Data-driven interactable registry for the 3D world
export const INTERACTABLES = [
  {
    id: 'spawn-resume-desk',
    zone: 'Spawn Hub',
    type: 'resume',
    label: 'Resume & Career Desk',
    teaser: 'Start here: Career summary & PT Savana Madani Teknologi',
    actionText: 'Inspect Resume',
    position: [0, 1.2, 7.2],
    radius: 3.4,
  },
  {
    id: 'dev-skills-terminal',
    zone: 'Technical Skills',
    type: 'skills',
    label: 'Technical Skills Terminal',
    teaser: 'Unity, C#, UnityWebRequest, Mirror & Laravel stack',
    actionText: 'View Tech Skills',
    position: [-11.5, 1.2, 0.2],
    radius: 3.6,
  },
  {
    id: 'proj-logistics',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'logistic-application',
    label: 'Logistic Application Bay',
    teaser: '4 modules: Stowage, Yard, Supply Chain & Beer Game',
    actionText: 'Inspect 4 Modules',
    position: [-6.6, 1.3, -9.2],
    radius: 3.3,
  },
  {
    id: 'proj-odol',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'odol',
    label: 'ODOL Inspection Booth',
    teaser: 'Port Over Dimension Over Loading simulation',
    actionText: 'Inspect ODOL',
    position: [-4.0, 1.3, -11.5],
    radius: 3.1,
  },
  {
    id: 'proj-traffic',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'rekayasa-lalu-lintas',
    label: 'Rekayasa Lalu Lintas Display',
    teaser: '2D rest-area vehicle traffic simulation',
    actionText: 'Inspect Traffic Sim',
    position: [-1.3, 1.3, -12.6],
    radius: 3.1,
  },
  {
    id: 'proj-tickets',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'ticket-passengers',
    label: 'Ticket Passengers Gate',
    teaser: '10–50 passenger ticket accept/reject validation',
    actionText: 'Inspect Ticket Sim',
    position: [1.5, 1.3, -12.6],
    radius: 3.1,
  },
  {
    id: 'proj-harbour',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'port-harbour',
    label: 'Port Harbour 3D Model',
    teaser: 'Interactive 3D Bakauheni port & camera labels',
    actionText: 'Inspect Port Harbour',
    position: [4.2, 1.3, -11.5],
    radius: 3.1,
  },
  {
    id: 'proj-vtcv',
    zone: 'Project Zone',
    type: 'project',
    projectId: 'vtcv',
    label: 'VTCV Maritime Radar',
    teaser: 'Merak–Bakauheni & Palembang vessel routes',
    actionText: 'Inspect VTCV',
    position: [6.8, 1.3, -9.2],
    radius: 3.3,
  },
  {
    id: 'lab-movara',
    zone: 'Personal Lab',
    type: 'movara',
    label: 'MOVARA Media Kiosk',
    teaser: 'Personal Laravel + MySQL web app at movara.fun',
    actionText: 'Inspect MOVARA',
    position: [11.5, 1.3, 1.2],
    radius: 3.6,
  },
  {
    id: 'contact-comms-desk',
    zone: 'Achievement & Contact',
    type: 'contact',
    label: 'Education, Certificate & Contact',
    teaser: 'SMKN 1 Padaherang, Gameseed 2024 & direct links',
    actionText: 'Open Info & Contact',
    position: [8.0, 1.3, 9.2],
    radius: 3.6,
  },
];
