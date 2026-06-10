/**
 * Central design tokens — single source of truth for the CI palette and
 * layout presets used by the block "Design" controls.
 *
 * Admin side: the token arrays feed Payload select options (German labels).
 * Frontend side: the class maps translate a token value into utility classes.
 *
 * Adding a CI color later = one entry here + one CSS custom property in globals.css.
 */

export const colorTokens = [
  { label: { de: 'Standard (Weiß)', en: 'Default (white)' }, value: 'default' },
  { label: { de: 'Hellgrau', en: 'Light gray' }, value: 'muted' },
  { label: { de: 'Primärfarbe', en: 'Primary' }, value: 'primary' },
  { label: { de: 'Sekundärfarbe', en: 'Secondary' }, value: 'secondary' },
  { label: { de: 'Dunkel', en: 'Dark' }, value: 'dark' },
] as const

export type ColorToken = (typeof colorTokens)[number]['value']

// Background always pairs with a readable foreground so editors
// cannot produce unreadable combinations.
export const backgroundClasses: Record<ColorToken, string> = {
  default: 'bg-background text-foreground',
  muted: 'bg-muted text-foreground',
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  dark: 'bg-foreground text-background',
}

export const spacingTokens = [
  { label: { de: 'Kein Abstand', en: 'None' }, value: 'none' },
  { label: { de: 'Kompakt', en: 'Compact' }, value: 'compact' },
  { label: { de: 'Normal', en: 'Normal' }, value: 'normal' },
  { label: { de: 'Groß', en: 'Large' }, value: 'large' },
] as const

export type SpacingToken = (typeof spacingTokens)[number]['value']

export const spacingClasses: Record<SpacingToken, string> = {
  none: 'py-0',
  compact: 'py-8',
  normal: 'py-16',
  large: 'py-24',
}

export const widthTokens = [
  { label: { de: 'Schmal', en: 'Narrow' }, value: 'narrow' },
  { label: { de: 'Normal', en: 'Normal' }, value: 'normal' },
  { label: { de: 'Breit', en: 'Wide' }, value: 'wide' },
  { label: { de: 'Volle Breite', en: 'Full width' }, value: 'full' },
] as const

export type WidthToken = (typeof widthTokens)[number]['value']

export const widthClasses: Record<WidthToken, string> = {
  narrow: 'container max-w-3xl',
  normal: 'container',
  wide: 'container max-w-none px-4 md:px-8',
  full: 'w-full',
}
