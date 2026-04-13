import fs from 'node:fs'

const p = new URL('../src/components/Button.tsx', import.meta.url)
let s = fs.readFileSync(p, 'utf8')

const pairs = [
  [
    new RegExp(
      'var\\(--sem\\\\\\\\/object-fills\\\\\\\\/[^,)]+,([^)]+)\\)',
      'g',
    ),
    '$1',
  ],
  [new RegExp('var\\(--sem\\\\\\\\/brdr\\\\\\\\/[^,)]+,([^)]+)\\)', 'g'), '$1'],
  [new RegExp('var\\(--sem\\\\\\\\/text\\\\\\\\/[^,)]+,([^)]+)\\)', 'g'), '$1'],
  [
    new RegExp(
      'var\\(--spacing\\\\\\\\/spacing-[^,)]+,([^)]+)\\)',
      'g',
    ),
    '$1',
  ],
  [
    new RegExp(
      String.raw`font-\[family-name:var\(--font\\/family\\/ac-nord-text,'AC_Nord_Text:Bold',sans-serif\)\]`,
      'g',
    ),
    'font-bold',
  ],
  [new RegExp(String.raw`font-\[var\(--font\\/weight\\/bold,normal\)\]`, 'g'), ''],
  [
    new RegExp(
      String.raw`text-\[length:var\(--font\\/type-size\\/labels\\/md,14px\)\]`,
      'g',
    ),
    'text-[14px]',
  ],
  [
    new RegExp(
      String.raw`text-\[length:var\(--font\\/type-size\\/labels\\/lg,16px\)\]`,
      'g',
    ),
    'text-[16px]',
  ],
  [
    new RegExp(
      String.raw`text-\[length:var\(--font\\/type-size\\/links\\/md,14px\)\]`,
      'g',
    ),
    'text-[14px]',
  ],
  [
    new RegExp(
      String.raw`text-\[length:var\(--font\\/type-size\\/links\\/lg,16px\)\]`,
      'g',
    ),
    'text-[16px]',
  ],
  [
    new RegExp(
      String.raw`leading-\[var\(--font\\/line-height\\/labels\\/md,20px\)\]`,
      'g',
    ),
    'leading-[20px]',
  ],
  [
    new RegExp(
      String.raw`leading-\[var\(--font\\/line-height\\/labels\\/lg,20px\)\]`,
      'g',
    ),
    'leading-[20px]',
  ],
  [
    new RegExp(
      String.raw`leading-\[var\(--font\\/line-height\\/links\\/md,20px\)\]`,
      'g',
    ),
    'leading-[20px]',
  ],
  [
    new RegExp(
      String.raw`leading-\[var\(--font\\/line-height\\/links\\/lg,22px\)\]`,
      'g',
    ),
    'leading-[22px]',
  ],
]

for (const [re, rep] of pairs) {
  s = s.replace(re, rep)
}

fs.writeFileSync(p, s)
console.log('done')
