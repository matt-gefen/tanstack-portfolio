import { createFileRoute, Link } from '@tanstack/react-router'
import experienceData from '../data/experience.json'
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

function About() {
  const experiences = experienceData.experiences as unknown as ExperienceData[]
  console.log('experiences', experiences)
  const items = experiences.map((item) => {
    return (
      <div
        key={item.id}
        className="container m-auto grid grid-cols-2 gap-4"
        id="Software Engineer"
      >
        <div className="">
          <h4>{item.time}</h4>
        </div>
        <div className="">
          <div className="mb-4">
            <Link className="" to={item.link} target="_blank">
              {item.title} at {item.subtitle}
              <span className="">{/* <ArrowUp size="18px" /> */}</span>
            </Link>
          </div>
          <div className="">
            {/* <ul className="">
              {item.skills.map((skill, index) => {
                return (
                  <li key={index}>
                    <div className="">{skill}</div>
                  </li>
                )
              })}
            </ul> */}
            <div className="">
              <p>{item.description}</p>
            </div>
          </div>
        </div>
      </div>
    )
  })
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <div className="">
          <h1 className="">Experience</h1>
          <hr className="solid_line" />
        </div>
        <div className="flex flex-col gap-4 mt-4">{items}</div>
      </section>
    </main>
  )
}
