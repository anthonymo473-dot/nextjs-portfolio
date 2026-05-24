import { About } from "@/components/sections/about"
import { ExperienceSection } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { getData } from "@/lib/data"

export default async function Page() {
  const data = await getData()

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 rounded-lg border-2 border-gray-100 dark:border-gray-600 shadow-md dark:shadow-[0_10px_25px_-5px_rgba(255,255,255,0.2)]">
      <div className="space-y-16">
        <About about={data.about} />
        <ExperienceSection experience={data.experience} />
        <Projects projects={data.projects} />
      </div>
    </div>
  )
}
