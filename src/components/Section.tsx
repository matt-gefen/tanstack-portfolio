import { Link } from '@tanstack/react-router'

export default function Section({
  id,
  header,
  subheading,
  link,
  linkText,
  children,
}: {
  id: string
  header: string
  subheading?: string
  link?: string
  linkText?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-8">
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex flex-row justify-between">
          <h2 className="text-lg">{header}</h2>
          {link && linkText && <Link to={link}>{linkText}</Link>}
        </div>
        {subheading ?? <p>{subheading}</p>}
      </div>
      {children as React.ReactNode}
    </section>
  )
}
