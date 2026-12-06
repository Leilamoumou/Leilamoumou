
// Hero (top of the page)
export const HERO = {
  name: "Leila Moumou",
  tags: ["Software Engineer", "CS '26 Grad"],
  bio: "As of Fall '26, I'm an AI-Native Software Engineer @ Accenture, and I'm currently working on a few of my personal projects in my free time!",
  ctas: [
    { href: "#projects", label: "See My Work Here! →" },
    { href: "#currently", label: "Check Out What I'm Currently Up To →" },
  ],
}


export const SECTIONS = {
  interests: { id: "interests", nav: "About Me++", title: "About Me++" },
  projects: { id: "projects", nav: "Projects", title: "Projects" },
  currently: { id: "currently", nav: "Curr_Commits", title: "My Latest Commits" },
  contact: { id: "contact", nav: "Contact", title: "Let's Connect" },
}

export const INTERESTS = [
  "Algorithms and development have fascinated me since I was a kid. I'd play Flash games (or even Mario Kart) and be amazed that code could bring such things to life!",
  "I also grew an interest in cybersecurity, a world where analysis, debugging, and verification are critical. I'm especially interested in how verification systems built on formal methods can be integrated into modern cybersecurity infrastructure.",
]

export const PROJECTS = [
  {
    name: "For The Culture",
    date: "Apr 2026",
    description:
      "In New York City, many fundamental resources, such as health centers, food banks, and transportation, are predominantly documented in English, creating a hurdle for the city's vast non-English speaking population. This website was built at Hunter Hacks to centralize these resources in a way that is both intuitive and inclusive. I worked on the frontend with teammate Islam and individually on the backend for the map page, including map toggling and wiring up the open-source food bank and bus route data.",
    tags: ["HunterHacks26", "React", "Gemini 2.5 API", "Google Maps API", "Firebase", "Render"],
    links: [
      { href: "https://hunter-hacks-2026.onrender.com/", label: "Live site" },
      { href: "https://github.com/Leilamoumou/ForTheCulture", label: "GitHub" },
    ],
    color: "#FF3CAC",
  },
  {
    name: "FlowFix",
    date: "Capstone",
    description:
      "Architected with my group a scalable full-stack system for our capstone, choosing React.js, Node.js, NoSQL, and an external AI/ML API for growth and modular extensibility. Set up a GitHub Actions CI/CD pipeline from prototype through final release, automating testing and deployment to GitHub Pages on every push to main.",
    tags: ["CI/CD", "JavaScript", "Firebase", "Firestore", "Gemini API"],
    links: [{ href: "https://github.com/Leilamoumou/flowfix-capstone", label: "GitHub" }],
    color: "#3cb4ff",
  },
  {
    name: "Empire / Mimikatz Kerberos Attack Forensics",
    date: "Jul 2025",
    description:
      "Conducted forensic analysis of an Empire/Mimikatz Kerberos credential harvesting attack, analyzing 2,480 network events in Splunk to identify C2 patterns, detect DCSync/DRSUAPI abuse across 4 compromised workstations, and map TTPs to MITRE ATT&CK (T1558.003, T1078, T1071.001).",
    tags: ["CodePath", "Splunk", "Wireshark", "VirusTotal"],
    links: [],
    color: "#FF3CAC",
  },
]

export const CURRENTLY = {
  lastUpdated: "5/4/26",
  intro: "Check out my most recent commits!",
  items: [
    {
      name: "MeowCode",
      date: "Personal Project",
      description:
        "A project where I talk about my favorite CS topics and explain some of them in terms of cats!",
      tags: [],
      links: [{ href: "https://github.com/Leilamoumou/Meowcode", label: "Check it out" }],
      color: "#3cb4ff",
    },
  ],
}

export const CONTACT = {
  subtitle: "I'm open to opportunities to grow and learn through new faces!",
  linkedin: "https://www.linkedin.com/in/leila-moumou/",
  // TODO: Formspree form ID (the part after https://formspree.io/f/).
  // Create a free form at formspree.io, id will be within the following: 
  formspreeId: "",
}

export const FOOTER = "Developed by Leila Moumou"
