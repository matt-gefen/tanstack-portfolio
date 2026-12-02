import TextEffectBlurFadeIn from '#/components/ui/text-blur-fade-in'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-2 sm:pt-6">
        <TextEffectBlurFadeIn>Test</TextEffectBlurFadeIn>
      </div>
    </>
  )
}
