/**
 * Where We Fly spacing scale — Figma Spacing documentation
 * https://www.figma.com/design/MtyZJYHTmOfzxQrpiHNJr8/Where-We-Fly?node-id=21-43077
 *
 * Tailwind: same keys are registered in `src/index.css` @theme as `--spacing-*`
 * (e.g. `p-400`, `gap-200`, `my-000`).
 */

export const SPACING_PX = {
  '000': 0,
  '025': 2,
  '050': 4,
  '100': 8,
  '150': 12,
  '200': 16,
  '300': 24,
  '400': 32,
  '500': 40,
  '600': 48,
  '800': 64,
  '1000': 80,
  '1200': 96,
  '1600': 128,
  '2000': 160,
} as const

export type SpacingToken = keyof typeof SPACING_PX

const ORDER: SpacingToken[] = [
  '000',
  '025',
  '050',
  '100',
  '150',
  '200',
  '300',
  '400',
  '500',
  '600',
  '800',
  '1000',
  '1200',
  '1600',
  '2000',
]

/** Nearest token by pixel distance (ties pick the larger px value). */
export function nearestSpacingToken(px: number): SpacingToken {
  let best: SpacingToken = '000'
  let bestDist = Number.POSITIVE_INFINITY
  for (const key of ORDER) {
    const v = SPACING_PX[key]
    const d = Math.abs(px - v)
    if (d < bestDist || (d === bestDist && v > SPACING_PX[best])) {
      bestDist = d
      best = key
    }
  }
  return best
}
