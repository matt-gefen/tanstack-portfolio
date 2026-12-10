const CONTENT = {
  stamp: '',
  headlineBefore: 'How I build software',
  headlineAccent: '',
  headlineAfter: '',
  lede: 'Principles for how I operate',
}

const FEATURES = [
  {
    title: 'Small details on purpose',
    detail:
      'The little things matter. Considering even the smallest piece creates a more cohesive whole every time.',
  },
  {
    title: 'Make it real early',
    detail:
      'I know that projects can feel abstract. Delivering prototypes as early as possible makes envisioning the final product far easier.',
  },
  {
    title: 'Own it in production',
    detail:
      'Deployment is only the halfway point. I test what I build, create and watch the dashboards after deploy, and respond to any issues with speed.',
  },
  {
    title: 'Easy to pick up',
    detail:
      'Documentation, clear and readable code, industry standards, and minimal dependencies. I build for an easy hand-off whenever that day comes.',
  },
]

export function FeatureGrid() {
  return (
    <section className="@container">
      <div className="">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-5 @min-[40rem]:px-5 @min-[40rem]:py-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              {CONTENT.stamp}
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground @min-[40rem]:text-5xl">
              {CONTENT.headlineBefore}{' '}
              <span className="italic text-brand">
                {CONTENT.headlineAccent}
              </span>
              {CONTENT.headlineAfter}
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {CONTENT.lede}
            </p>
          </div>
        </div>
      </div>

      <div className="">
        <div className="mx-auto max-w-7xl">
          <ul className="grid grid-cols-1 gap-px overflow-hidden @min-[40rem]:grid-cols-2 @5xl:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <li
                key={feature.title}
                className="bg-background p-6 @min-[40rem]:p-8"
              >
                <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-lg font-medium text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
