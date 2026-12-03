import { InView } from './ui/in-view'

export default function Section({
  id,
  header,
}: {
  id: string
  header: string
}) {
  return (
    <InView>
      <section id={id}>
        <div>
          <h2>{header}</h2>
        </div>
      </section>
    </InView>
  )
}
