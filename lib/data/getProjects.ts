import type { Project } from "@/lib/notion/types"

export async function getProjects(): Promise<Project[]> {
  // Mock data - replace with your own projects
  return [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with Next.js, featuring product catalog, shopping cart, and payment integration.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
      githubLink: "https://github.com/yourname/ecommerce",
      previewLink: "https://ecommerce-demo.com",
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, user authentication, and team collaboration features.",
      tags: ["React", "Node.js", "Socket.io", "MongoDB", "JWT"],
      githubLink: "https://github.com/yourname/tasks",
      previewLink: "https://tasks-app.com",
    },
    {
      id: "3",
      title: "Portfolio Website",
      description: "A modern portfolio built with Next.js and Tailwind CSS, showcasing projects and experience with a clean design.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      githubLink: "https://github.com/yourname/portfolio",
      previewLink: "https://yourportfolio.com",
    },
  ]
}
