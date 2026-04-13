import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const NAV: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/buttons', label: 'Button' },
  { to: '/components', label: 'All variants' },
  { to: '/text-links', label: 'Text link' },
  { to: '/dropdown', label: 'Dropdown' },
  { to: '/checkbox', label: 'Checkbox' },
  { to: '/radio', label: 'Radio' },
  { to: '/text-field', label: 'Text field' },
  { to: '/toggle', label: 'Toggle' },
]

export function ComponentShowcaseLayout({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
          <div>
            <h1 className="heading-h3 mb-000 text-neutral-900">{title}</h1>
            <p className="paragraph-default mt-100 max-w-2xl text-neutral-500">{description}</p>
          </div>
          <nav className="flex max-w-xl flex-wrap gap-x-200 gap-y-100">
            {NAV.map((item) => (
              <Link
                key={item.to}
                className="label-md-semi text-[var(--color-text-link)] underline decoration-solid underline-offset-4"
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
      </div>
    </div>
  )
}
