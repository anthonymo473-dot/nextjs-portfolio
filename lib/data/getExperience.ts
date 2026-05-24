import type { Experience } from "@/lib/notion/types"

export async function getExperience(): Promise<Experience[]> {
  // Mock data - replace with your own experience
  return [
    {
      id: "1",
      time: "2023 - Present",
      title: "Senior Frontend Developer",
      description: "Led development of multiple React applications, mentored junior developers, and improved performance by 40%.",
      experienceUrl: "https://example.com",
      experienceName: "Tech Company Inc.",
    },
    {
      id: "2",
      time: "2021 - 2023",
      title: "Full Stack Developer",
      description: "Built full-stack web applications using Next.js and Node.js, implemented CI/CD pipelines, and collaborated with design teams.",
      experienceUrl: "https://example.com",
      experienceName: "Startup Corp",
    },
    {
      id: "3",
      time: "2020 - 2021",
      title: "Junior Developer",
      description: "Started my journey in web development, working on frontend features and learning industry best practices.",
      experienceUrl: "https://example.com",
      experienceName: "Digital Agency",
    },
  ]
}
