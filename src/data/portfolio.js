export const profile = {
  name: "Ahmad Arsam",
  title: "Full-Stack Web Developer",
  subtitle: "Laravel & React",
  location: "Parwan, Afghanistan",
  bio: "Computer Science student at Parwan University, building my way toward full-stack web development through real projects and continuous learning.",
  email: "ahmad.arsam6667@gmail.com",
  github: "https://github.com/AhmadArsam",
  linkedin: "https://www.linkedin.com/in/ahmad-arsam-849863358/",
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
    id: "portfolio",
    title: "Developer portfolio",
    description: "The site you’re browsing. One content file supplies the project cards, skills and navigation.",
    tech: ["React", "Tailwind CSS", "Vite"],
    status: "Public source",
    repo: "https://github.com/AhmadArsam/portfolio",
    highlights: ["Keyboard navigation", "Reduced motion support"],
  },
  {
    id: "little-lemon-booking-form",
    title: "Table booking in Dari",
    description: "A right-to-left form for choosing a date, evening slot and party size. Guests can review a local preview without submitting personal details.",
    tech: ["React", "JavaScript", "Node.js tests"],
    status: "Private demo",
    highlights: ["30-day booking window", "Local time validation"],
  },
  {
    id: "laravel-ecommerce",
    title: "Product catalog",
    description: "Browse products priced in Afghanis. Search by name and category, then move between pages without losing either filter.",
    tech: ["Laravel", "PHP", "SQL", "Blade"],
    status: "Private demo",
    highlights: ["Active products only", "HTTP feature tests"],
  },
  {
    id: "little-lemon",
    title: "Little Lemon menu",
    description: "Filter dishes by course and search across names and ingredients. Try words in any order to narrow the results.",
    tech: ["React", "Vite", "JavaScript"],
    status: "Private demo",
    highlights: ["Combined filters", "Prices stored in cents"],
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
