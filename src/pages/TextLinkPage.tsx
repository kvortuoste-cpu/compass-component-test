import { ComponentShowcaseLayout } from './ComponentShowcaseLayout'
import { TextLinkVariantsMatrix } from './variantMatrices'

export function TextLinkPage() {
  return (
    <ComponentShowcaseLayout
      title="Text link"
      description="Figma Text Links component set — state × type/size matrix. Documentation copy from Figma is not shown here."
    >
      <section>
        <h2 className="mb-4 text-lg font-bold text-neutral-900">Variants</h2>
        <p className="mb-6 max-w-2xl text-sm text-neutral-500">
          Component set from the Text Links file in Figma (same library as Buttons).
        </p>
        <TextLinkVariantsMatrix />
      </section>
    </ComponentShowcaseLayout>
  )
}
