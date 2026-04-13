/**
 * Where We Fly typography — class names for `src/styles/typography-tokens.css`
 *
 * Headings: node 21-43451 · Paragraphs: 21-43954 · Hyperlinks: 21-44391 · Labels: 21-44180
 */

export const HEADING_BREAKPOINTS = {
  tabletMin: '768px',
  desktopMin: '1024px',
} as const

export const HEADING_LEVELS = [
  'h1',
  'h2',
  'h3',
  'h3-semi',
  'h4',
  'h4-semi',
  'h5',
  'h5-semi',
  'h6',
  'h6-semi',
] as const

export type HeadingLevel = (typeof HEADING_LEVELS)[number]

export function headingClass(level: HeadingLevel): string {
  return `heading-${level}`
}

export const PARAGRAPH_SIZES = ['default', 'xl', 'lg', 'md', 'sm'] as const
export type ParagraphSize = (typeof PARAGRAPH_SIZES)[number]

export function paragraphClass(size: ParagraphSize): string {
  if (size === 'default') {
    return 'paragraph-default'
  }
  return `paragraph-${size}`
}

export const PARAGRAPH_LIST_SIZES = ['xl', 'lg', 'md', 'sm'] as const
export type ParagraphListSize = (typeof PARAGRAPH_LIST_SIZES)[number]

export function paragraphListClass(size: ParagraphListSize): string {
  return `paragraph-list-${size}`
}

export type HyperlinkSize = 'xl' | 'lg' | 'md' | 'sm'
export type HyperlinkWeight = 'bold' | 'medium'

export function hyperlinkClass(size: HyperlinkSize, weight: HyperlinkWeight): string {
  return `hyperlink-${size}-${weight}`
}

export type LabelSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs'
export type LabelWeight = 'regular' | 'semi' | 'bold'

export function labelClass(size: LabelSize, weight: LabelWeight): string {
  return `label-${size}-${weight}`
}
