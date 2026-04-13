import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { ToggleVariantsMatrix } from './variantMatrices'

export function TogglePage() {
  return (
    <ComponentShowcaseLayout
      title="Toggle"
      description="Figma Toggle component set — interaction state × on/off. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from Toggles in Where We Fly (node <span className="font-mono text-neutral-700">17:74243</span>
          ).
        </p>
        <ToggleVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
