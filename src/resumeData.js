export const profile = {
  name: "Raushan Kumar",
  email: "kumarraushan2797@gmail.com",
  github: "https://github.com/Raushan018",
  linkedin: "https://www.linkedin.com/in/raushan-kumar-454645261/",
  leetcode: "https://leetcode.com/u/CodeCrafters0/",
  resume: "/raushan-kumar-resume.pdf"
};

export const projects = [
  {
    id: "pinpoint",
    title: "PinPoint Connect",
    category: "Full stack",
    featured: true,
    description:
      "A location-based social platform that helps people discover and reconnect through shared places and moments.",
    highlights: [
      "Missed connections and lost-and-found use cases.",
      "Privacy-focused mutual connections, backed by REST APIs and MongoDB."
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    image: `${process.env.PUBLIC_URL}/project-previews/pinpoint.webp`,
    imageAlt:
      "PinPoint Connect demo homepage with its reconnect through shared places introduction",
    live: "https://www.pinpointconnect.app/",
    github: "https://github.com/Raushan018/PinPoint"
  },
  {
    id: "cinesync",
    title: "CineSync",
    category: "Full stack",
    description:
      "A distributed, real-time watch-party app that keeps video playback in sync across a room of viewers.",
    highlights: [
      "Socket.io event broadcasting for 100+ concurrent users with sub-200ms latency.",
      "Reusable UI, memoization, and lazy loading reduced render time by 40%."
    ],
    tech: ["React", "Node.js", "Express", "Socket.io", "WebRTC"],
    image: `${process.env.PUBLIC_URL}/sync.png`,
    imageAlt:
      "CineSync home screen with Spider-Man artwork and controls to create or join a watch party",
    live: "https://movie-party-bice.vercel.app/",
    github: "https://github.com/Raushan018/Movie-Party"
  },
  {
    id: "tmdb",
    title: "TMDB 2.0",
    category: "Full stack",
    description:
      "A movie and series discovery app for exploring what to watch next, with ratings and detailed cast biographies.",
    highlights: [
      "Discover movies and series, explore ratings, and learn about the cast.",
      "Keep track of favorites and build a personal watchlist."
    ],
    tech: ["TypeScript", "TMDB API"],
    image: `${process.env.PUBLIC_URL}/project-previews/tmdb-2-0.webp`,
    imageAlt: "TMDB 2.0 movie and series discovery app",
    live: "https://movie-rating-ebon.vercel.app",
    github: "https://github.com/Raushan018/TMDB-2.0"
  },
  {
    id: "smartlift",
    title: "Intelligent Elevator System",
    category: "Embedded & IoT",
    description:
      "An embedded computer vision project that combines ESP32 hardware with crowd analytics for intelligent elevator operation.",
    highlights: [
      "Co-led development and validated the system through live multi-floor tests.",
      "Received a patent offer from Jadavpur University."
    ],
    tech: ["ESP32", "OpenCV", "Computer Vision", "Embedded Systems"],
    image: require("./assets/images/elevatex-blueprint.webp"),
    imageAlt:
      "ElevateX diagram showing how camera-based crowd counts across three floors guide the elevator controller.",
    github:
      "https://github.com/Raushan018/ElevateX-smart-lift-The-Future-of-Crowd---Aware-Elevators"
  }
];

export const experiences = [
  {
    company: "Nexority Infotech Private Limited",
    role: "Full Stack Developer",
    type: "Contract",
    date: "Apr 2026 – Oct 2026",
    location: "Noida, India · Remote",
    bullets: [
      "Developed responsive interfaces using React.js, JavaScript, HTML, CSS, and Tailwind CSS across 10+ pages.",
      "Built 15+ reusable UI components and integrated 5+ REST API endpoints for dynamic content and data handling.",
      "Optimized and debugged application code, targeting a 20% reduction in unnecessary rendering and loading overhead."
    ]
  },
  {
    company: "Skillence Tech",
    role: "Full Stack Developer Intern",
    type: "Internship",
    date: "Jan 2026 – Apr 2026",
    location: "Kolkata, India · Remote",
    bullets: [
      "Contributed to a scalable platform built with React.js and Tailwind CSS.",
      "Developed dashboards, course modules, and authentication flows with reusable components across 10+ pages.",
      "Collaborated on REST API integrations and state management that cut redundant network calls by 30%."
    ]
  },
  {
    company: "Jadavpur University",
    role: "Research Intern",
    type: "Embedded Systems & Computer Vision",
    date: "May 2025 – Jul 2025",
    location: "Kolkata, India",
    bullets: [
      "Co-led an intelligent elevator system combining ESP32 hardware with OpenCV-driven crowd analytics.",
      "Validated the system in live multi-floor tests and secured a patent offer from Jadavpur University."
    ]
  }
];

export const skills = [
  {
    title: "Frontend",
    symbol: "◫",
    items: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    title: "Backend & databases",
    symbol: "{ }",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "SQL",
      "FastAPI",
      "JWT Authentication",
      "REST APIs"
    ]
  },
  {
    title: "DevOps & tools",
    symbol: "⌘",
    items: [
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
      "Git",
      "GitHub",
      "Postman",
      "AWS",
      "Vercel",
      "Railway",
      "VS Code"
    ]
  },
  {
    title: "Languages & fundamentals",
    symbol: "</>",
    items: [
      "C/C++",
      "Java",
      "JavaScript",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "MySQL",
      "Computer Networks"
    ]
  },
  {
    title: "AI-assisted development",
    symbol: "✳",
    items: [
      "GitHub Copilot",
      "Generative AI",
      "Prompt Engineering",
      "ChatGPT",
      "Claude"
    ]
  },
  {
    title: "Real-time & embedded",
    symbol: "⌁",
    items: [
      "Socket.io",
      "WebRTC",
      "ESP32",
      "OpenCV",
      "Computer Vision",
      "Embedded Systems"
    ]
  }
];

export const education = [
  {
    degree: "B.Tech · Electronics & Communication Engineering",
    school: "Netaji Subhash Engineering College, Kolkata",
    year: "2022 – 2026",
    logo: require("./assets/images/nsec.jpg")
  },
  {
    degree: "Higher Secondary · BSEB XII",
    school: "Jagjiwan College, Gaya",
    year: "2021",
    logo: require("./assets/images/jagjiwan.jpg")
  },
  {
    degree: "Secondary · CBSE X",
    school: "D.A.V Public School, Sherghati",
    year: "2019",
    logo: require("./assets/images/dav.jpg")
  }
];

export const achievements = [
  {
    symbol: "✧",
    title: "Smart Lift patent offer",
    description:
      "Received a patent offer from Jadavpur University for the intelligent Smart Lift System.",
    label: "Research · May – Jul 2025"
  },
  {
    symbol: "◈",
    title: "Oracle AI Foundations",
    description:
      "Earned Oracle Certified Foundations Associate — AI Foundations certification.",
    label: "Certification · OCI 2025"
  },
  {
    symbol: "⌘",
    title: "NIELIT Kolkata",
    description:
      "Completed an internship in Blockchain, Big Data & Data Science.",
    label: "Professional training"
  },
  {
    symbol: "✳",
    title: "Ideas, shipped",
    description:
      "Built and deployed 30+ full-stack and embedded projects across Web, IoT, and Real-Time Distributed Systems.",
    label: "Hands-on engineering"
  }
];
