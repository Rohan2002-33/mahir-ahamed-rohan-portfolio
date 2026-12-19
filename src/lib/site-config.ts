// All personal content lives here so it can be edited in one place.
// Everything below comes from Mahir's brief and resume — never add unverified details.

export const site = {
  name: "Mahir Ahamed Rohan",
  headline: "Aspiring Full-Stack Developer",
  tagline:
    "Passionate about building modern web applications, mobile experiences and practical digital solutions.",
  heroBadges: ["Flutter", "Dart", "Python", "JavaScript", "Firebase"],
  location: "Narayanganj, Dhaka, Bangladesh",
  email: "mahirrohan08@gmail.com",
  githubUsername: "Rohan2002-33",
  githubUrl: "https://github.com/Rohan2002-33",
  linkedinUrl: "https://www.linkedin.com/in/mahir-ahamed-rohan-820030305/",
  resume: {
    path: "/resume/Mahir_Ahamed_Rohan_Junior_Flutter_Developer.pdf",
    fileName: "Mahir_Ahamed_Rohan_Junior_Flutter_Developer.pdf",
    designation: "Junior Flutter Developer",
    sections: [
      "Professional Summary",
      "Technical Skills",
      "Projects",
      "Education",
      "Certifications & Activities",
    ],
  },
  about: [
    "I'm a final-year B.Sc. (Engg.) student at the University of Frontier Technology, Bangladesh, focused on Flutter application development with hands-on project work in Flutter and Dart.",
    "I've built mobile app features with Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging, Provider state management, Hive local persistence and Google Maps-based GPS tracking.",
    "My interests span full-stack web development, frontend and backend development, Flutter mobile apps and Python programming.",
  ],
  interests: [
    "Full-Stack Web Development",
    "Frontend Development",
    "Backend Development",
    "Flutter Mobile Apps",
    "Python Programming",
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#featured", label: "Featured" },
  { href: "#projects", label: "Projects" },
  { href: "#resume", label: "Resume" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const skillGroups = [
  { title: "Mobile", items: ["Flutter", "Dart", "Android development", "Material 3 UI"] },
  { title: "Web & Languages", items: ["JavaScript", "Python", "HTML", "CSS"] },
  {
    title: "Backend & APIs",
    items: [
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Cloud Messaging",
      "REST API integration",
    ],
  },
  { title: "State & Storage", items: ["Provider", "Hive"] },
  { title: "Maps & Location", items: ["Google Maps Flutter", "Geolocator"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Android Studio"] },
] as const;

export interface FeaturedProject {
  title: string;
  stack: readonly string[];
  points: readonly string[];
  repoUrl: string;
  note?: string;
}

// Change this list to choose which projects are featured. Text is taken from the resume.
export const featuredProjects: readonly FeaturedProject[] = [
  {
    title: "Real-Time Location Tracker",
    stack: ["Flutter", "Dart", "Google Maps", "Geolocator", "Provider"],
    points: [
      "Live GPS tracking app that refreshes location at 10-second intervals, updates a Google Maps marker and draws a polyline of the travelled route.",
      "Permission and GPS-service handling, camera follow controls, route history and live distance/coordinate statistics.",
    ],
    repoUrl: "https://github.com/Rohan2002-33/real_time_location_tracker",
  },
  {
    title: "Firebase Task Manager",
    stack: ["Flutter", "Dart", "Firebase Authentication", "Cloud Firestore", "FCM"],
    points: [
      "Email/password and Google sign-in flows, password reset and task CRUD operations backed by Cloud Firestore.",
      "Task search, status filters, sorting, Firebase Cloud Messaging, foreground local notifications and notification-based task navigation.",
    ],
    repoUrl: "https://github.com/Rohan2002-33/firebase_task_manager",
  },
  {
    title: "Flux Racers",
    stack: ["Flutter", "Dart", "Godot 4", "Android"],
    points: [
      "Android 3D racing game combining a Flutter app shell with a Godot 4 gameplay activity; includes Career, Quick Race, Grid Sprint, Time Trial, garage and settings.",
    ],
    repoUrl: "https://github.com/Rohan2002-33/FluxRacers",
    note: "Playable and actively developed — not a production-complete release.",
  },
  {
    title: "Notes App",
    stack: ["Flutter", "Dart", "Hive"],
    points: [
      "Notes app with add, view, edit, delete and title-search; notes are persisted locally using Hive so data remains after app restart.",
    ],
    repoUrl: "https://github.com/Rohan2002-33/notes_app",
  },
];

export const education = [
  {
    school: "University of Frontier Technology, Bangladesh",
    degree: "B.Sc. (Engg.) in Educational Technology and Engineering",
    detail: "Final Year · Expected Graduation: 2027",
  },
  {
    school: "Dr. Mahbubur Rahman Mollah College, Dhaka",
    degree: "Higher Secondary Certificate (HSC)",
    detail: "2021",
  },
  {
    school: "Adarsha School Narayanganj",
    degree: "Secondary School Certificate (SSC)",
    detail: "2019",
  },
] as const;

export const activities = [
  "Complete Research Training: From Zero to Publication — Bangladesh Advanced Research Training Center (BARTC)",
  "Certificate of Participation, SciBlitz 2.0 — AI Hackathon segment; Team Gamma",
  "21st Century Core Employment Skills, Job Ready Program — Wadhwani Opportunity",
  "Campus Ambassador — ICT Olympiad Bangladesh",
  "Campus Ambassador — Champion Empowerment Program 2026 (OMLAS)",
  "Member — UFTB STEAM Club, UFTB Language Club and UFTB Math Club",
] as const;
