import TextEffectBlurFadeIn from '#/components/ui/text-blur-fade-in'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <div className="min-h-screen mx-auto w-full max-w-6xl px-5 sm:px-8 pt-2 sm:pt-6 flex flex-col gap-4">
        <TextEffectBlurFadeIn as="h1" className="font-bold text-5xl">
          Seamless web experiences built for real people.
        </TextEffectBlurFadeIn>
        <TextEffectBlurFadeIn
          className="font-medium text-gray-500"
          as="p"
          per="line"
          delay={0.5}
        >
          Hi, I'm Matt Gefen. A developer living in Boulder, CO. I work to craft
          seamless web experiences for people aiming to solve real problems.
          When I'm not working, I'm likely outside with my partner Olivia and
          our dog Basil, playing a tabletop game, or reading a book.
        </TextEffectBlurFadeIn>
      </div>
    </>
  )
}
