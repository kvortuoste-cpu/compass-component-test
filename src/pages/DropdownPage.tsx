import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { DropdownVariantsMatrix } from './variantMatrices'

export function DropdownPage() {
  return (
    <ComponentShowcaseLayout
      title="Dropdown"
      description="Figma Dropdown (closed field) component set — state × hint matrix. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from the Dropdowns page in Where We Fly (node <span className="font-mono text-neutral-700">17:74290</span>
          ).
        </p>
        <DropdownVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
