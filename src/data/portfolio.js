export const profile = {
  name: "Ahmad Arsam",
  title: "Full-Stack Web Developer",
  subtitle: "Laravel & React",
  location: "Parwan, Afghanistan",
  bio: "Computer Science student at Parwan University, building my way toward full-stack web development through real projects and continuous learning.",
  email: "ahmad.arsam6667@gmail.com",
  github: "https://github.com/AhmadArsam",
  linkedin: "https://www.linkedin.com/in/ahmad-arsam-849863358/",
  resumeUrl: "[Add Resume URL]",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export const skills = [
  { name: "Laravel", category: "Backend" },
  { name: "PHP", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
];

export const projects = [
  {
    id: "laravel-ecommerce",
    title: "Laravel E-commerce",
    description:
      "A practice e-commerce project currently being developed with Laravel. It includes different user roles such as Admin, Vendor, and Customer. More features will be added as development continues.",
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    status: "In Progress",
    repo: "https://github.com/AhmadArsam/laravel-ecommerce",
    demo: null,
    highlights: ["Role-based access (Admin, Vendor, Customer)"],
  },
  {
    id: "little-lemon-booking-form",
    title: "Little Lemon Booking Form",
    description:
      "A React project created as part of my Front-End development learning path. It focuses on building an interactive booking form with React components and state management.",
    tech: ["React", "JavaScript", "HTML5", "CSS3"],
    status: "Completed",
    repo: "https://github.com/[Add GitHub Username]/little-lemon-booking-form",
    demo: null,
    highlights: ["React form components", "State management"],
  },
];

export const certificates = [
  { title: "Advanced React", issuer: "Meta", year: 2025 },
  { title: "React Basics", issuer: "Meta", year: 2025 },
  { title: "Programming with JavaScript", issuer: "Meta", year: 2025 },
  { title: "HTML and CSS in Depth", issuer: "Meta", year: 2024 },
  { title: "Introduction to Front-End Development", issuer: "Meta", year: 2024 },
  {
    title: "Introduction to Web Development with HTML, CSS, JavaScript",
    issuer: "IBM",
    year: 2024,
  },
];

export const education = [
  {
    institution: "Parwan University",
    degree: "Bachelor's (BS)",
    field: "Computer Science",
    expected: "2027",
    location: "Parwan, Afghanistan",
  },
];
