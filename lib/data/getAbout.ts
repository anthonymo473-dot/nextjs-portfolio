import type { About } from "@/lib/notion/types"

export async function getAbout(): Promise<About | null> {
  // Mock data - replace with your own information
  return {
    id: "1",
    title: "Full Stack Developer",
    description: "I'm a passionate developer with experience building web applications. I love working with modern technologies and creating beautiful, functional user experiences.",
    contact: "hello@example.com",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
  }
}
