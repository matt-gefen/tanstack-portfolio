import { Link } from '@tanstack/react-router'

export default function Section({
  id,
  header,
  link,
  children,
}: {
  id: string
  header: string
  link: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-8">
      <div className="flex flex-row justify-between mb-4">
        <h2 className="text-lg">{header}</h2>
        <Link to={link}>Link text</Link>
      </div>
      {children as React.ReactNode}
    </section>
  )
}
