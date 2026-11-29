// All content of the portfolio lives here (source: CV "Lebenslauf_Arnold_IT").
// Edit this file to update the site – no need to touch the components.

export const PERSONAL_INFO = {
  name: "Arnold Dogmo",
  initials: "AD",
  role: "Business Informatics Student · Aspiring ML Engineer",
  location: "Worms, Germany",
  email: "teudogmo@gmail.com",
  typewriterLines: [
    "Building ML pipelines that create business value.",
    "Exploring LLMs & Agentic AI.",
    "Automating processes at John Deere.",
    "Looking for a bachelor thesis partner.",
  ],
  summary:
    "Analytical Business Informatics student in the final phase of my bachelor's degree, looking for a forward-thinking partner company for my bachelor thesis. I combine solid knowledge of Artificial Intelligence (LLMs, Agentic AI) and software development with strong business understanding (process optimization and automation at John Deere). My goal is to bring my independent way of working and hands-on skills to build technology solutions that deliver real economic value.",
  goal: "ML Engineer",
  socials: {
    github: "https://github.com/mrtaff23",
    linkedin: null, // add your LinkedIn URL here
    email: "mailto:teudogmo@gmail.com",
  },
};

export const EXPERIENCE = [
  {
    company: "John Deere",
    location: "Mannheim",
    period: "Mar 2026 – Present",
    roles: [
      {
        title: "IT & Automation Intern – Smart Connected Factory",
        points: [
          "Developed tailored applications and automated workflows (Power Apps, Power Automate) to digitalize the department.",
          "Designed and implemented economically viable AI use cases for process optimization, cost reduction and maximizing business value.",
        ],
      },
      {
        title: "IT Business Analyst Intern – HR Digitalization",
        points: [
          "International project environment: supported the rollout of a new workforce management / time-tracking system (UKG Pro) through requirements engineering and system testing.",
          "Interface role: central link between business departments and IT, translating functional requirements.",
          "Ensured smooth operations through data validation, key-user support and employee training.",
        ],
      },
    ],
  },
  {
    company: "Hochschule Worms",
    location: "Worms",
    period: "Current",
    roles: [
      {
        title: "Student Research Assistant – Startup Center",
        points: [
          "Technical support and data management in the university's internal CRM.",
          "Supported the creation and visualization of Business Model Canvases for student startups.",
        ],
      },
    ],
  },
];

export const VOLUNTEERING = [
  {
    title: "Event Coordinator",
    org: "Hult Prize Foundation",
    points: [
      "Organized and supported workshops on digital education and intercultural collaboration.",
      "Tech events promoting diversity and innovation in the community.",
      "Active role in discussions and group work on “AI for Business”, UX, agile methods and process modeling/automation.",
    ],
  },
  {
    title: "Programming Tutor",
    org: "Verein Afrikanischer Studenten Worms e.V.",
    points: ["Tutoring in programming, algorithms & data structures."],
  },
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "AI Underwriting Assistant",
    category: "ml",
    subCategory: "ml",
    tag: "Personal project",
    description:
      "End-to-end ML pipeline for automated risk assessment in the insurance industry.",
    contributions: [
      "Built a scalable REST API (FastAPI) for real-time predictions and batch processing",
      "Integrated an interactive Plotly/Dash dashboard to monitor model performance",
      "Production features: data validation, logging, error handling",
    ],
    tech: ["Python", "Scikit-Learn", "FastAPI", "Plotly Dash", "Pandas", "Docker", "Git"],
    links: {
      colab: "https://colab.research.google.com/drive/1smfzqL0YhDXZ1n7mIBfLPJWqZbKh59gj?usp=sharing",
    },
  },
  {
    id: 2,
    title: "AI Agent with MongoDB",
    category: "ml",
    subCategory: "ml",
    tag: "MongoDB University",
    badge: "Badge: AI Agents with MongoDB",
    description:
      "Intelligent agent using MongoDB as long- and short-term memory; retrieves information via Vector Search and summarizes web content.",
    contributions: [
      "Context management with LangChain & MongoDB",
      "Embeddings and tool orchestration for flexible task handling",
      "Demonstrated autonomous decision-making by the agent",
    ],
    tech: ["Python", "LangChain", "MongoDB Atlas", "Vector Search", "OpenAI", "Web Scraping"],
    links: {},
  },
  {
    id: 3,
    title: "Investigating Netflix Movies",
    category: "data",
    subCategory: "datascience",
    tag: "DataCamp project",
    description:
      "Exploratory data analysis of Netflix movie data to uncover trends and patterns in the content catalog.",
    contributions: [
      "Data cleaning and feature engineering with Python & Pandas",
      "Visualized trends by decade and genre with Matplotlib",
      "Derived business insights for content strategy",
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
    links: {},
  },
  {
    id: 4,
    title: "Exotic Market",
    category: "app",
    subCategory: "app",
    tag: "University project",
    description:
      "Mobile marketplace for buying and selling exotic products – for private users and merchants – with authentication, data management and real-time sync.",
    contributions: [
      "Built the app architecture in Flutter",
      "Implemented Firebase Authentication and Firestore integration",
      "Local data storage with SharedPreferences, version control with Git",
    ],
    tech: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Cloud Functions", "Git"],
    links: {},
  },
  {
    id: 5,
    title: "Mini CRM System",
    category: "app",
    subCategory: "app",
    tag: "Personal project",
    description:
      "Lean mobile CRM for small businesses and student initiatives: manage contacts, interactions, segmentation, follow-ups and simple marketing actions.",
    contributions: [
      "App architecture focused on usability and scalability",
      "Firebase Authentication and Firestore data model",
      "Customer segmentation and interaction history",
      "Simple dashboard visualizing customer activity",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Firestore", "Git"],
    links: {},
  },
  {
    id: 6,
    title: "Inventory Management Tool",
    category: "web",
    subCategory: "web",
    tag: "Personal project",
    description:
      "Web application for managing stock levels with a focus on forecasting and cost optimization.",
    contributions: [
      "Built with PHP, MySQL and a REST API",
      "Time-series analysis for stock forecasting",
      "Automated order suggestions using simple agentic logic",
      "KPI reports to increase efficiency",
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "REST API"],
    links: {},
  },
];

export const SKILLS = [
  {
    group: "Programming & AI",
    items: [
      "Machine Learning", "TensorFlow", "PyTorch", "Scikit-Learn", "Keras", "AI Agents", "LangChain",
      "Python", "Dart", "JavaScript", "TypeScript", "C#", "C++", "PHP", "CSS",
    ],
  },
  {
    group: "Frameworks & Tools",
    items: [
      "Docker", "Node.js", "React", "Flutter", "PyQt5", "FastAPI", "Dask", "Firebase (Auth, Firestore, Cloud Functions)",
      "Copilot Studio", "Power Automate", "Power Apps", "UKG Pro", "Lucidchart", "Git", "VS Code",
    ],
  },
  {
    group: "Databases & Analytics",
    items: [
      "MySQL", "PostgreSQL", "SQLite", "MongoDB (Atlas & Vector Search)",
      "Pandas", "Matplotlib", "Power BI",
    ],
  },
  {
    group: "UX & Design",
    items: ["Figma", "Canva", "Responsive Design", "Mobile First"],
  },
  {
    group: "Software Quality",
    items: ["Unit Testing", "REST APIs", "Single Page Applications"],
  },
];

export const EDUCATION = [
  {
    school: "Hochschule Worms",
    degree: "B.Sc. Business Informatics (Wirtschaftsinformatik)",
    period: "2024 – Present",
    courses: [
      "Machine Learning", "ERP Systems", "Databases", "Business Process Management", "Analysis & Algebra",
      "Algorithms & Data Structures", "Controlling", "Statistics", "Software Engineering",
    ],
  },
  {
    school: "University of Yaoundé I",
    degree: "B.Sc. Computer Science",
    period: "2021 – 2023",
    courses: [
      "Algorithms", "Electrostatics", "Data Structures", "Operating Systems", "Computer Networks",
      "Programming", "Cryptography",
    ],
  },
  {
    school: "Government Bilingual High School Bertoua",
    degree: "GCE Advanced & Ordinary Level",
    period: "2014 – 2021",
    courses: ["Mathematics with Statistics", "Information & Communication Technology", "Economics"],
  },
];

export const LANGUAGES = [
  { name: "German", level: "C1" },
  { name: "English", level: "C1" },
  { name: "French", level: "C1" },
];

export const INTERESTS = [
  "Coding and tinkering on web & app projects",
  "Data visualization & analysis (Pandas …)",
  "UX design & prototyping with Figma",
  "Tech events, workshops & community projects",
  "Basketball (10 years in a team)",
  "Football & fitness",
  "Travelling & discovering new cultures",
];
