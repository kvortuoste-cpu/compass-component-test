import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { TextFieldVariantsMatrix } from './variantMatrices'

export function TextFieldPage() {
  return (
    <ComponentShowcaseLayout
      title="Text field"
      description="Figma Text Field component set — state × hint matrix. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from Text Input Fields in Where We Fly (node <span className="font-mono text-neutral-700">17:72963</span>
          ).
        </p>
        <TextFieldVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
