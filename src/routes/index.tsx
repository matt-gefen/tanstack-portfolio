import Section from '#/components/Section'
import { CopyButton } from '#/components/ui/copy-button'
import TextEffectBlurFadeIn from '#/components/ui/text-blur-fade-in'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="min-h-screen mx-auto w-full max-w-6xl px-5 sm:px-8 pt-2 sm:pt-6 flex flex-col gap-6">
      <TextEffectBlurFadeIn as="h1" className="font-semibold text-7xl">
        Seamless web experiences built for real people.
      </TextEffectBlurFadeIn>
      <div className="flex flex-row gap-2 w-full">
        <div className="flex flex-col gap-2 flex-1">
          <TextEffectBlurFadeIn
            className="font-medium text-2xl text-gray-500"
            as="p"
            per="line"
            delay={0.5}
          >
            {`I'm Matt Gefen, a full stack developer living in Boulder, CO.`}
          </TextEffectBlurFadeIn>
          <TextEffectBlurFadeIn
            className="font-medium text-2xl text-gray-500"
            as="p"
            per="line"
            delay={0.5}
          >
            {`I work to engineer software solutions for people aiming to solve real problems.`}
          </TextEffectBlurFadeIn>
        </div>
        <div className="grow-0 w-1/3">
          <CopyButton
            value="hello@mattgefen.com"
            copiedLabel="hello@mattgefen.com"
            idleLabel="hello@mattgefen.com"
            size="lg"
            className="flex-row-reverse"
          />
        </div>
      </div>
      {/* <TextEffectBlurFadeIn
        className="font-medium text-2xl text-gray-500"
        as="p"
        per="line"
        delay={0.5}
      >
        When I'm not coding, I'm likely outside with my partner Olivia and our
        dog Basil, playing a tabletop game, or reading a book.
      </TextEffectBlurFadeIn> */}
      <Section id="about" header="About Me" />
    </div>
  )
}
