export const driveImage = (fileId: string) =>
  `https://lh3.googleusercontent.com/d/${fileId}=w1600`;

export const navigation = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export const projects = [
  {
    number: "01",
    title: "Catholic School Assessment System",
    category: "Education Platform",
    description:
      "A web-based platform that digitizes school evaluation workflows for the Catholic Education Council.",
    image: driveImage("1ib1rvR0sW34DwqeHtqa3DYGKo-UnbPrw"),
    technologies: ["PHP", "MySQL"],
    url: "https://drive.google.com/drive/folders/1pRU1ERi7jEczrSYldf0PSzF7EHGM_935",
  },
  {
    number: "02",
    title: "Azimuth Adventure Club",
    category: "Website & CMS",
    description:
      "A multilingual website and content management platform with digital donation workflows.",
    image: driveImage("13ewd0ClExhbZs-qm0SCtNU8XiH_zGRAa"),
    technologies: ["Next.js", "React", "CMS"],
    url: "https://drive.google.com/drive/folders/1DT30YZCuHnEwmRSrcVG15SP-lAZWAJK7",
  },
  {
    number: "03",
    title: "Hospital Management System",
    category: "Healthcare System",
    description:
      "Backend services for hospital operations, including patient queue management and performance optimization.",
    image: driveImage("1lRZJejt8qLWs5deDz_7eMsnpnJhTZSm0"),
    technologies: ["Java", "Spring Boot"],
    url: "https://drive.google.com/drive/folders/13hmwcM-IkufeyOS8anppRBfVnUqHtg8S",
  },
  {
    number: "04",
    title: "Maze of the Tomb",
    category: "Game Development",
    description:
      "A grid-based adventure game featuring A* pathfinding for real-time NPC navigation.",
    image: driveImage("1br0ddqk8idguIOV57LA2b9KeA7Q4ILOr"),
    technologies: ["Godot", "GDScript"],
    url: "https://drive.google.com/drive/folders/1H3Utiscez6UuJbpZxYrBucQR7zC-VBXk",
  },
];

export const experiences = [
  {
    type: "Experience",
    position: "Freelance Developer",
    company: "Azimuth Adventure Club",
    period: "Jul 2026 — Present",
    description:
      "Developing a multilingual website and custom CMS with website functionality and digital donation workflows.",
  },
  {
    type: "Experience",
    position: "Freelance Developer",
    company: "Catholic Education Council (MPK)",
    period: "Mar 2026 — Aug 2026",
    description:
      "Developed a school assessment platform supporting 470 schools, 520 registered users, and 50 assessment criteria.",
  },
  {
    type: "Experience",
    position: "Backend Developer (Part-Time)",
    company: "PT Digital Nusantara Adisolusi",
    period: "Nov 2024 — Aug 2026",
    description:
      "Developed backend services across healthcare, e-commerce, and psychology applications.",
  },
  {
    type: "Experience",
    position: "Backend Developer (Internship)",
    company: "PT Digital Nusantara Adisolusi",
    period: "Aug 2024 — Nov 2024",
    description:
      "Built REST API endpoints, CRUD operations, and third-party API integrations.",
  },
  {
    type: "Education",
    position: "Bachelor of Informatics",
    company: "Universitas Sanata Dharma",
    period: "2022 — 2026",
    description:
      "GPA: 3.68 / 4.00 · Focus: System Development & Artificial Intelligence.",
  },
];

export const skillGroups = [
  {
    category: "Backend Development",
    skills: ["Java", "Spring Boot", "PHP", "Laravel", "REST API"],
  },
  {
    category: "Frontend Development",
    skills: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    category: "Database & Integration",
    skills: ["MySQL", "SQL", "Database Transactions", "Midtrans", "DOKU"],
  },
  {
    category: "Other",
    skills: ["Git", "Godot", "GDScript", "A* Pathfinding"],
  },
];

export const sectionLabelSx = {
  color: "primary.main",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 2,
  textTransform: "uppercase" as const,
};
