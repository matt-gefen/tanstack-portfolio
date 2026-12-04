import Section from '#/components/Section'
import { CopyButton } from '#/components/ui/copy-button'
import { Stagger, StaggerChild } from '#/components/ui/stagger'
import TextEffectBlurFadeIn from '#/components/ui/text-blur-fade-in'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="min-h-screen mx-auto w-full max-w-6xl px-5 sm:px-8 pt-4 sm:pt-8 flex flex-col gap-5 sm:gap-6">
      <TextEffectBlurFadeIn
        as="h1"
        className="w-5/6 font-semibold text-4xl sm:text-6xl"
      >
        Seamless web experiences built for real people.
      </TextEffectBlurFadeIn>
      <Stagger delay={0.6} stagger={0.3}>
        <div className="grid items-end sm:grid-cols-12">
          <StaggerChild y={22} className="sm:col-span-8">
            <p className="font-medium text-lg sm:text-xl dark:text-gray-400 text-gray-500 ">
              {`I'm Matt Gefen, a full stack engineer living in Boulder, CO. I work to craft software solutions for people aiming to solve real problems.`}
            </p>
          </StaggerChild>
          <div className="flex mt-5 sm:mt-6 sm:col-span-8">
            <StaggerChild y={22}>
              <CopyButton
                value="hello@mattgefen.com"
                copiedLabel="Copied to clipboard"
                idleLabel="hello@mattgefen.com"
                size="lg"
                className="flex-row rounded-full"
              />
            </StaggerChild>
          </div>
        </div>
        <div className="mt-10">
          <StaggerChild y={22}>
            <Section
              id={'about'}
              header={'About Me'}
              link="/about"
              linkText="My Experience"
            >
              <div className="flex flex-col gap-2">
                <p>
                  My goal as an engineer is to create products that empower
                  users. I have a strong foundation in building accessible yet
                  complex web applications using TypeScript and React on the
                  frontend and Python with FastAPI on the backend.
                </p>
                <p>
                  When I'm not coding, I'm likely outside with my wife Olivia
                  and our dog Basil, playing a tabletop game, or reading a book.
                </p>
              </div>
            </Section>
          </StaggerChild>
          <StaggerChild y={22}>
            <Section
              id={'projects'}
              header={"What I've Built"}
              link="/projects"
              linkText="More Projects"
              subheading="Projects I have worked on"
            >
              Content
            </Section>
          </StaggerChild>
          <StaggerChild y={22}>
            <Section
              id={'contact'}
              header={'Get In Touch'}
              link="/contact"
              linkText="Contact Me"
              subheading="Currently available for projects"
            >
              Content
            </Section>
          </StaggerChild>
        </div>
      </Stagger>
    </div>
  )
}
