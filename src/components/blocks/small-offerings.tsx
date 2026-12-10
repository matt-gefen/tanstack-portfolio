import { Separator } from '../ui/separator'

const OFFERINGS = [
  {
    title: 'Product engineering',
    detail:
      'Production components, motion and prototypes that answer the question a static mock cannot.',
  },
  {
    title: 'Backend engineering',
    detail: 'API development, database integrations, billing management',
  },
  {
    title: 'DevOps and cloud services',
    detail: '',
  },
]

export default function SmallOfferings() {
  return (
    <section className="@container">
      <div className="mx-auto max-w-7xl">
        <ul className="grid grid-cols-1 gap-px overflow-hidden @5xl:grid-cols-3">
          {OFFERINGS.map((offering, i) => (
            <li
              key={offering.title}
              className={`p-6 bg-background ${i < OFFERINGS.length - 1 ? ' border-b-2' : 'border-b-0'} ${i < OFFERINGS.length - 1 ? ' @5xl:border-r-2 @5xl:border-b-0' : 'border-r-0'}`}
            >
              <h3 className="mt-3 text-lg font-medium text-foreground">
                {offering.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {offering.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Design engineering

// Production React components, motion and prototypes that answer the question a static mock cannot.
