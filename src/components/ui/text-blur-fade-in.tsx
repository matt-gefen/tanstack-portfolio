import { TextEffect } from '../motion-primitives/text-effect'
import type { TextEffectProps } from '../motion-primitives/text-effect'

export default function TextEffectBlurFadeIn({
  children,
  per = 'word',
  as = 'p',
  className,
  delay,
}: TextEffectProps) {
  return (
    <TextEffect
      preset="fade-in-blur"
      speedReveal={2}
      speedSegment={0.6}
      as={as}
      className={className}
      per={per}
      delay={delay}
    >
      {children}
    </TextEffect>
  )
}
