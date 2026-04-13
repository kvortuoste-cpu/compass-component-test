import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { CheckboxVariantsMatrix } from './variantMatrices'

export function CheckboxPage() {
  return (
    <ComponentShowcaseLayout
      title="Checkbox"
      description="Checkbox input pattern — state × hint matrix. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Compass Web Platform Checkbox-Input pattern — layout, type scale, and colours follow the same tokens as Dropdown
          and Text link.
        </p>
        <CheckboxVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
