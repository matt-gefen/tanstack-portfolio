import { TextEffect } from '../motion-primitives/text-effect'

export default function TextEffectBlurFadeIn({
  children,
}: {
  children: string
}) {
  return (
    <TextEffect preset="fade-in-blur" speedReveal={1.1} speedSegment={0.3}>
      {children}
    </TextEffect>
  )
}
