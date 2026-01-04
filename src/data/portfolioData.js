export const profileData = {
  name: "Mani Bharathi",
  title: "Full-Stack Developer",
  bio: "Full-Stack Developer building robust web applications. Based in India.",
  longBio: `Full-Stack Developer with hands-on experience in building and deploying real-world web applications using the MERN stack and MySQL/PostgreSQL.

Independently developed a complete matrimonial web application called 'Siruvapuri Matrimonial', handling frontend, backend, database design, authentication, and server deployment.

This project helped gain strong practical experience in full-stack development, REST APIs, database management, and production debugging.

Currently working at Webexcel Technologies Private Limited, contributing to developing web-based solutions.

Actively seeking Junior Full-Stack / Web Developer opportunities where skills can contribute and grow.`,
  avatar: "url('images/mani.jpg')",
  social: {
    github: "https://github.com/ManiBee237",
    linkedin: "https://linkedin.com/in/mani-bharathi-dev",
    email: "jpmanibharathi@gmail.com"
  }
}

export const techStack = {
  Frontend: ["React.js", "Next.js", "Javascript"],
  // Mobile: ["React Native", "Expo"],
  Styling: ["Tailwind CSS", "Sass", "CSS"],
  Backend: ["Node.js", "Express", ],
  Database: ["MongoDB", "PostgreSQL", "MySQL"],
  "Dev Tools": ["Git", "GitHub", "Docker"],
  Cloud: ["AWS EC2 Services", "IAM Roles", "S3 Bucket", "Lambda", "Amplify"],
  others: ["Domain Hosting", "Website Maintenance"]
}

export const projects = [
  {
    id: "nike-ecommerce",
    name: "Invoice Intelligence Web Application",
    icon: "folder",
    color: "#3b82f6",
    description: "Smart invoice management platform for automated billing, taxes, payments, and insightful financial reporting.",
    longDescription: `Invoice Intelligence is a smart invoice management platform designed to simplify billing, 
    payments, and financial tracking for businesses. It automates invoice creation, tax calculations (GST/TDS), 
    payment reconciliation, and real-time reporting through an intuitive dashboard. 
    Built with scalability and accuracy in mind, the system helps organizations reduce manual errors, 
    gain financial insights, and manage invoices efficiently across clients and transactions.`,
    technologies: ["MongoDB", "Tailwind CSS", "React", "Node.js"],
    image: "/images/project1.png",
    link: "#",
    github: "https://github.com/ManiBee237/InvoiceIntelligence.git",
    files: [
      { name: "Invoice_Intel.txt", type: "text" },
      { name: "Inv.go", type: "link" },
      { name: "Inv.png", type: "image" },
      { name: "Design.fig", type: "figma" }
    ]
  },
  {
    id: "ai-resume-analyzer",
    name: "Siruvapuri Murugan Matrimonial",
    icon: "folder",
    color: "#8b5cf6",
    description: "Built using the PERN stack, it enables end-to-end workflows, reporting, and automation, and is deployed on the cloud with Docker and SSL. The project showcases a complete, production-ready solution built to solve real client needs.",
    longDescription: `This project is a scalable SaaS platform built using a modern PERN stack 
    to address real-world business requirements. It features a secure backend with JWT-based authentication,
     role-based access control, and a multi-tenant architecture. The system includes complete workflows for 
     user management, data handling, reporting, and business logic automation. Deployed using Docker on cloud 
     infrastructure with SSL and domain-based routing, the application is optimized for performance, security,
      and maintainability. This project highlights my ability to independently design, develop, and deploy a 
      production-ready SaaS solution aligned with real client needs.`,
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    image: "/images/logo1.png",
    link: "https://siruvapuri.fintel.site",
    github: "https://github.com/ManiBee237/siruvapuri.git",
    files: [
      { name: "README.md", type: "text" },
      { name: "demo.mp4", type: "video" },
      { name: "architecture.png", type: "image" }
    ]
  },
//   {
//     id: "food-delivery-app",
//     name: "Food Delivery App",
//     icon: "folder",
//     color: "#f59e0b",
//     description: "A full-featured food delivery application with real-time tracking and payment integration.",
//     longDescription: `A comprehensive food delivery platform connecting restaurants, delivery drivers, and customers.

// Key Features:
// - Real-time order tracking with GPS
// - Multiple payment gateway integrations
// - Restaurant management dashboard
// - Driver mobile app with route optimization
// - Customer reviews and ratings system
// - Loyalty program and promotions

// Built with React Native for mobile, Next.js for web, and Node.js backend.`,
//     technologies: ["React Native", "Next.js", "Node.js", "MongoDB", "Stripe"],
//     image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
//     link: "https://food-delivery.example.com",
//     github: "https://github.com/manibharathi/food-delivery",
//     files: [
//       { name: "Project Overview.txt", type: "text" },
//       { name: "mobile-preview.png", type: "image" },
//       { name: "web-preview.png", type: "image" }
//     ]
//   }
]

export const resumeData = {
  experience: [
    {
      company: "Webexcel Technologies Private Limited",
      role: "Full-Stack Developer",
      period: "2023 - Present",
      description: "Contributing to developing web-based solutions using modern technologies."
    },
    {
      company: "Siruvapuri Matrimonial",
      role: "Developer",
      period: "2022 - 2023",
      description: "Independently developed a complete matrimonial web application, handling frontend, backend, database design, authentication, and server deployment."
    }
  ],
  education: [
    {
      school: "SRMIST Ramapuram University",
      degree: "Bachelor of Computer Science Integrated AIML",
      period: "2024 - (expected at)2027"
    }
  ],
  skills: Object.values(techStack).flat()
}

export const desktopIcons = [
  { id: 'macintosh', name: 'Macintosh HD', type: 'drive', action: 'finder' },
  { id: 'projects', name: 'Projects', type: 'folder', action: 'projects' },
  { id: 'about', name: 'About Me', type: 'folder', action: 'about' },
  { id: 'resume', name: 'Resume.pdf', type: 'pdf', action: 'resume' },
  { id: 'contact', name: 'Contact.vcf', type: 'contact', action: 'contact' }
]

export const dockApps = [
  { id: "finder", name: "Finder", icon: "finder" },
  { id: "launchpad", name: "Launchpad", icon: "launchpad" },
  { id: "mail", name: "Mail", icon: "mail" },
  { id: "terminal", name: "Terminal", icon: "terminal" },
  { id: "trash", name: "Trash", icon: "trash" }
]
