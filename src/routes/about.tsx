import { createFileRoute, Link } from '@tanstack/react-router'
import experienceData from '../data/experience.json'
import skillsData from '../data/skills.json'
export const Route = createFileRoute('/about')({
  component: About,
})

interface ExperienceData {
  id: string
  title: string
  subtitle: string
  time: string
  link: string
  description: string
  skills: string[]
}

interface SkillsData {
  id: string
  title: string
  content: string[]
  text: string
}

function About() {
  const experiences = experienceData.experiences as unknown as ExperienceData[]
  const skills = skillsData.skills as unknown as SkillsData[]
  const experienceSection = experiences.map((item) => {
    return (
      <div
        key={item.id}
        className="container m-auto grid grid-cols-3"
        id="Software Engineer"
      >
        <div className="col-span-1">
          <h4>{item.time}</h4>
        </div>
        <div className="col-span-2">
          <div className="mb-4">
            <Link className="" to={item.link} target="_blank">
              {item.title} at {item.subtitle}
              <span className="">{/* <ArrowUp size="18px" /> */}</span>
            </Link>
          </div>
          <div className="">
            <div className="">
              <p>{item.description}</p>
            </div>
          </div>
        </div>
      </div>
    )
  })
  const skillsSection = skills.map((item) => {
    const skillText = item.content.map((skill) => {
      return (
        <span className="bg-muted text-foreground rounded-md px-2.5 py-1 text-sm font-medium">
          {skill}
        </span>
      )
    })
    return (
      <div
        key={item.id}
        className="container m-auto grid grid-cols-3"
        id="skills"
      >
        <div className="col-span-1">
          <h4>{item.title}</h4>
        </div>
        <div className="col-span-2">
          <div className="flex gap-2">{skillText}</div>
        </div>
      </div>
    )
  })
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <div className="">
          <h1 className="">About</h1>
          <div className="flex flex-col gap-2">
            <p>
              My goal as an engineer is to create products that empower users. I
              have a strong foundation in building accessible yet complex web
              applications using TypeScript and React on the frontend and Python
              with FastAPI on the backend.
            </p>
            <p>
              When I'm not coding, I'm likely outside with my wife Olivia and
              our dog Basil, playing a tabletop game, or reading a book.
            </p>
          </div>
        </div>
      </section>
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <div className="">
          <h2 className="">How I work</h2>
        </div>
        {/* <div className="flex flex-col gap-4 mt-4">{experienceSection}</div> */}
      </section>
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <div className="">
          <h2 className="">Where I have worked</h2>
        </div>
        <div className="flex flex-col gap-4 mt-4">{experienceSection}</div>
      </section>
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <div className="">
          <h2 className="">Technical Skills</h2>
        </div>
        <div className="flex flex-col gap-4 mt-4">{skillsSection}</div>
      </section>
    </main>
  )
}
