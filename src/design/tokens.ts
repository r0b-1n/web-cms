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

// Gradients — CI-bound, composed from existing color variables only
export const gradientTokens = [
  { label: { de: 'Primär-Verlauf', en: 'Primary gradient' }, value: 'primary' },
  { label: { de: 'Dunkler Verlauf', en: 'Dark gradient' }, value: 'dark' },
  { label: { de: 'Dezenter Verlauf (Hellgrau)', en: 'Subtle gradient' }, value: 'subtle' },
] as const

export type GradientToken = (typeof gradientTokens)[number]['value']

export const gradientClasses: Record<GradientToken, string> = {
  primary: 'bg-gradient-to-br from-primary to-primary/70 text-primary-foreground',
  dark: 'bg-gradient-to-br from-foreground to-foreground/80 text-background',
  subtle: 'bg-gradient-to-b from-muted to-background text-foreground',
}

// Darkness overlay for background images (text readability)
export const overlayTokens = [
  { label: { de: 'Hell (20%)', en: 'Light (20%)' }, value: 'light' },
  { label: { de: 'Mittel (40%)', en: 'Medium (40%)' }, value: 'medium' },
  { label: { de: 'Stark (60%)', en: 'Strong (60%)' }, value: 'strong' },
] as const

export type OverlayToken = (typeof overlayTokens)[number]['value']

export const overlayClasses: Record<OverlayToken, string> = {
  light: 'bg-black/20',
  medium: 'bg-black/40',
  strong: 'bg-black/60',
}

// Split spacing (top/bottom independently)
export const spacingTopClasses: Record<SpacingToken, string> = {
  none: 'pt-0',
  compact: 'pt-8',
  normal: 'pt-16',
  large: 'pt-24',
}

export const spacingBottomClasses: Record<SpacingToken, string> = {
  none: 'pb-0',
  compact: 'pb-8',
  normal: 'pb-16',
  large: 'pb-24',
}

// Text alignment of the block content
export const textAlignTokens = [
  { label: { de: 'Linksbündig', en: 'Left' }, value: 'left' },
  { label: { de: 'Zentriert', en: 'Center' }, value: 'center' },
] as const

export type TextAlignToken = (typeof textAlignTokens)[number]['value']

export const textAlignClasses: Record<TextAlignToken, string> = {
  left: 'text-left',
  center: 'text-center',
}

// Scroll-into-view animations (opt-in per block)
export const animationTokens = [
  { label: { de: 'Keine', en: 'None' }, value: 'none' },
  { label: { de: 'Einblenden', en: 'Fade in' }, value: 'fade' },
  { label: { de: 'Von unten einblenden', en: 'Slide up' }, value: 'slideUp' },
] as const

export type AnimationToken = (typeof animationTokens)[number]['value']

// Card styling for card-like blocks (per-block field, not in shared settings)
export const cardStyleTokens = [
  { label: { de: 'Standard (Rahmen, abgerundet)', en: 'Default (border, rounded)' }, value: 'default' },
  { label: { de: 'Schatten', en: 'Shadow' }, value: 'shadow' },
  { label: { de: 'Flach (ohne Rahmen)', en: 'Flat (no border)' }, value: 'flat' },
] as const

export type CardStyleToken = (typeof cardStyleTokens)[number]['value']

export const cardStyleClasses: Record<CardStyleToken, string> = {
  default: 'rounded-lg border border-border bg-card',
  shadow: 'rounded-xl shadow-lg bg-card',
  flat: 'bg-transparent',
}
