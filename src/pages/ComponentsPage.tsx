import { Link } from 'react-router-dom'
import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import {
  ButtonVariantsMatrix,
  CheckboxVariantsMatrix,
  DropdownVariantsMatrix,
  RadioVariantsMatrix,
  TextFieldVariantsMatrix,
  TextLinkVariantsMatrix,
  ToggleVariantsMatrix,
} from './variantMatrices'

export function ComponentsPage() {
  return (
    <ComponentShowcaseLayout
      title="All variants"
      description="Combined matrices for dropdown, text field, toggle, checkbox, radio, button, and text link. Documentation copy from Figma is not shown here."
    >
      <section id="dropdowns" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Dropdown (closed field)</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from the Dropdowns page in Where We Fly (node{' '}
          <span className="font-mono text-neutral-700">17:74290</span>).{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/dropdown">
            Open Dropdown page
          </Link>
          .
        </p>
        <DropdownVariantsMatrix />
      </section>

      <section id="text-fields" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Text field</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from Text Input Fields in Where We Fly (node{' '}
          <span className="font-mono text-neutral-700">17:72963</span>).{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/text-field">
            Open Text field page
          </Link>
          .
        </p>
        <TextFieldVariantsMatrix />
      </section>

      <section id="toggles" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Toggle</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from Toggles in Where We Fly (node <span className="font-mono text-neutral-700">17:74243</span>).{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/toggle">
            Open Toggle page
          </Link>
          .
        </p>
        <ToggleVariantsMatrix />
      </section>

      <section id="checkboxes" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Checkbox input</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Compass Web Platform Checkbox-Input pattern.{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/checkbox">
            Open Checkbox page
          </Link>
          .
        </p>
        <CheckboxVariantsMatrix />
      </section>

      <section id="radios" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Radio input</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Compass Web Platform Nested / Radio-Input pattern.{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/radio">
            Open Radio page
          </Link>
          .
        </p>
        <RadioVariantsMatrix />
      </section>

      <section id="buttons" className="mb-16 scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Buttons</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from the Buttons page in Figma (e.g. Primary, Secondary, Tertiary, Close, List Button).
        </p>
        <ButtonVariantsMatrix />
      </section>

      <section id="text-links" className="scroll-mt-8">
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Text links</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from the Text Links file in Figma (same library as Buttons).{' '}
          <Link className="font-medium text-[#1460aa] underline underline-offset-2" to="/text-links">
            Open Text link page
          </Link>
          .
        </p>
        <TextLinkVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
