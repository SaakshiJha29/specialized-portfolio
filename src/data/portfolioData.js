/**
 * portfolioData.js
 * 
 * This file serves as the centralized data store for the entire portfolio.
 * It contains all the content (personal info, skills, projects, certifications, etc.)
 * displayed across the various React components. 
 * 
 * To update the portfolio content, simply edit the objects and arrays in this file.
 */

export const personalInfo = {
  name: "Saakshi Jha",
  roles: ["React Developer", "Full Stack Developer", "Problem Solver"],
  intro:
    "A passionate full-stack developer with strong foundations in frontend development, backend systems, and logical problem-solving. I enjoy building clean, responsive, and user-focused web applications while continuously sharpening my programming, debugging, and system design skills.",
  github: "https://github.com/SaakshiJha29",
  linkedin: "https://www.linkedin.com/in/saakshi-jha-851080298/",
  email: "saakshi5454@gmail.com",
  resumeLink: "https://drive.google.com/file/d/1k0nrelYFXn6BJVFGaqfgM8zmQ6y01RjS/view?usp=sharing",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: "SiHtml5", color: "#E34F26" },
      { name: "CSS", icon: "SiCss3", color: "#1572B6" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "React JS", icon: "SiReact", color: "#61DAFB" },
      { name: "Redux", icon: "SiRedux", color: "#764ABC" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "Bootstrap", icon: "SiBootstrap", color: "#7952B3" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node JS", icon: "SiNodedotjs", color: "#339933" },
      { name: "Express JS", icon: "SiExpress", color: "#FFFFFF" },
      { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "C", icon: "SiC", color: "#A8B9CC" },
      { name: "C++", icon: "SiCplusplus", color: "#00599C" },
      { name: "Java", icon: "FaJava", color: "#ED8B00" },
      { name: "Python", icon: "SiPython", color: "#3776AB" },
      { name: "C#", icon: "SiCsharp", color: "#239120" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "GitHub", icon: "SiGithub", color: "#FFFFFF" },
      { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
      { name: "Vercel", icon: "SiVercel", color: "#FFFFFF" },
      { name: "Netlify", icon: "SiNetlify", color: "#00C7B7" },
      { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
    ],
  },
];

export const projects = [
  {
    title: "Crypto Market Trend Dashboard",
    description:
      "A modern cryptocurrency dashboard built using React and Chart.js that visualizes real-time market trends. Integrates CoinGecko API for live 7-day price data. Features custom-styled dropdowns and light/dark theme switching.",
    techStack: ["React.js", "Chart.js", "JavaScript", "CSS", "API Integration"],
    github: "https://github.com/SaakshiJha29/Cryptovista-react",
    live: "https://crypto-alpha-drab.vercel.app/",
    image: "/crypto.png",
  },
  {
    title: "Eleganza Fashion E-Commerce",
    description:
    "A modern and responsive fashion e-commerce platform with a dynamic hero carousel, categorized collections (men, women, kids), animated testimonials, and interactive UI elements like dark/light mode and stats modal.",
    techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/SaakshiJha29/Eleganza",
    live: "https://cheery-piroshki-044276.netlify.app/",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Random Quote Machine",
    description:
    "An interactive quote generator web application built as part of the freeCodeCamp Frontend Libraries certification. Fetches and displays random quotes with dynamic styling and social sharing.",
    techStack: ["HTML", "CSS", "JavaScript", "API", "Frontend"],
    github: "https://github.com/SaakshiJha29/Quote-machine-FCC-PROJECT-",
    live: "https://quotemachine-flame.vercel.app/",
    image: "/quote.png",
  },
  {
    title: "Doodle Desk Daycare Enrollment System",
    description:
      "A responsive and user-friendly daycare enrollment web application designed to simplify the registration process for parents and administrators. Features a multi-step enrollment form, multi-child registration, medical record uploads, and program selection with form validation.",
    techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PHP"],
    github: "https://github.com/SaakshiJha29/DoodleDesk-Daycare-Management-System",
    // live: "#",
    image: "/doodledesk.png",
  }
];

export const certifications = [
  {
    title: "ChatGPT-4 Prompt Engineering",
    organization: "Infosys",
    date: "Aug 2025",
    link: "https://drive.google.com/file/d/1v7RsNEwfK1UHf6Kco7QjSVZ6EihZeCLp/view?usp=sharing",
    image: "/cert-infosys.png",
    description:
      "Learned advanced prompt engineering techniques for ChatGPT-4, focusing on crafting precise instructions, optimizing AI responses, and integrating generative AI workflows.",
  },
  {
    title: "Frontend Development Libraries",
    organization: "freeCodeCamp",
    date: "Feb 2026",
    link: "https://drive.google.com/file/d/1zSHUT1l8sQ_wWbN2wpTGTVRxpJznIZvS/view?usp=sharing",
    image: "/cert-fcc.png",
    description:
      "Completed comprehensive curriculum covering React, Redux, jQuery, Bootstrap, and Sass for building dynamic frontend applications.",
  },
  {
    title: "Computational Theory",
    organization: "Infosys Springboard",
    date: "Aug 2025",
    link: "https://drive.google.com/file/d/1GK89S-8ZdTBJarVGixa9AfWUvN9GogvM/view?usp=sharing",
    image: "/cert-computational.png",
    description:
      "Certified in Computational Theory fundamentals including automata, formal languages, and complexity theory.",
  },
  {
    title: "Cloud Computing",
    organization: "NPTEL",
    date: "Apr 2025",
    link: "https://drive.google.com/file/d/1F8xzSGixokUN5FL8dcanElDjcFPiXD1g/view?usp=sharing",
    image: "/cert-nptel.png",
    description:
      "Completed NPTEL certification in Cloud Computing covering cloud architectures, services, and deployment models.",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology - CSE (Full Stack Web Development)",
    institution: "Lovely Professional University, Jalandhar",
    period: "Aug 2023 - Present",
    grade: "CGPA: 7.18",
    description:
      "Focus: DSA, Web Technologies, and Software Development using React, Node.js, and MongoDB.",
  },
  {
    degree: "CBSE (XII) - PCM",
    institution: "Kendriya Vidyalaya, AFS Thane",
    period: "Apr 2022 - Mar 2023",
    grade: "Percentage: 77%",
    description:
      "Subjects: Physics, Chemistry, Math, Hindi, English.",
  },
  {
    degree: "CBSE (X)",
    institution: "Kendriya Vidyalaya, AFS Thane",
    period: "Apr 2020 - Mar 2021",
    grade: "Percentage: 94.4%",
    description: "Completed secondary education with distinction.",
  },
];

export const achievements = [
  {
    title: "5 Star in C++ and Java",
    platform: "HackerRank",
    description: "Achieved 5-star proficiency in C++ and Java problem-solving.",
    link: "https://www.hackerrank.com/profile/SaakshiJha29", // Add actual link later
    icon: "SiHackerrank"
  },
  {
    title: "Hackathon Participation",
    platform: "Various",
    description: "Actively participated in multiple hackathons, building innovative solutions.",
    link: "#",
    icon: "FaTrophy"
  },
  {
    title: "Consistent Problem Solver",
    platform: "LeetCode",
    description: "Demonstrating consistency in coding and algorithmic problem-solving abilities.",
    link: "https://leetcode.com/u/SaakshiJha29/", // Add actual link later
    icon: "SiLeetcode"
  },
  {
    title: "Open Source Contributor",
    platform: "GitHub",
    description: "Active contributor to open-source projects, showcasing collaborative development.",
    link: "https://github.com/SaakshiJha29",
    icon: "SiGithub"
  }
];

export const training = [
  {
    title: "DSA in C++",
    organization: "Cipher Schools",
    date: "Jul 2025",
    link: "https://drive.google.com/file/d/1yW-_io-zvewjR2-Z7IPDHFFDyI5_Iti_/view?usp=sharing",
    description:
      "Completed Data Structures and Algorithms training covering arrays, linked lists, stacks, queues, trees, graphs, and algorithm optimization with time/space complexity analysis.",
  }
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Training", href: "#training" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
