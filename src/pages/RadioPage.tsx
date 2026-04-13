import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { RadioVariantsMatrix } from './variantMatrices'

export function RadioPage() {
  return (
    <ComponentShowcaseLayout
      title="Radio"
      description="Radio input pattern — state × hint matrix. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Compass Web Platform Nested / Radio-Input pattern — same token set as checkboxes.
        </p>
        <RadioVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
