import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export function ButtonPage() {
  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Button</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Figma button component — common examples.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#1460aa]">
            <Link className="underline decoration-solid underline-offset-4" to="/">
              Home
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/components">
              All variants
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/text-links">
              Text link
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/dropdown">
              Dropdown
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/checkbox">
              Checkbox
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/radio">
              Radio
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/text-field">
              Text field
            </Link>
            <Link className="underline decoration-solid underline-offset-4" to="/toggle">
              Toggle
            </Link>
          </nav>
        </header>

        <section className="mb-12">
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-neutral-500">
            Primary & secondary
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="Primary" size="Standard" state="Default" />
            <Button type="Secondary" size="Standard" state="Default" />
            <Button type="Primary" size="Small" state="Default" />
            <Button type="Secondary" size="Small" state="Default" />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-neutral-500">
            Tertiary & close
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <Button type="Tertiary" size="Standard" state="Default" />
            <Button type="Tertiary" size="Standard" state="Persistent Underline" />
            <Button type="Close" size="Standard" state="Default" />
            <Button type="Close" size="Small" state="Default" />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-neutral-500">
            List button
          </h2>
          <div className="flex max-w-[336px] flex-col gap-2">
            <Button type="List Button" size="Standard" state="Default" />
            <Button type="List Button" size="Standard" state="Hover" />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-neutral-500">
            States (standard primary)
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="Primary" size="Standard" state="Default" />
            <Button type="Primary" size="Standard" state="Hover" />
            <Button type="Primary" size="Standard" state="Pressed" />
            <Button type="Primary" size="Standard" state="Loading" />
            <Button type="Primary" size="Standard" state="Disabled" />
          </div>
        </section>
      </div>
    </div>
  )
}
