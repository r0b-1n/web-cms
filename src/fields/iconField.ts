import type { Field } from 'payload'

import deepMerge from '@/utilities/deepMerge'

/**
 * Curated lucide icon names. Must stay in sync with the static map in
 * src/components/Icon — add new icons in BOTH places.
 */
export const iconOptions = [
  { label: { de: 'Haken', en: 'Check' }, value: 'check' },
  { label: { de: 'Haken im Kreis', en: 'Check circle' }, value: 'circle-check' },
  { label: { de: 'Stern', en: 'Star' }, value: 'star' },
  { label: { de: 'Herz', en: 'Heart' }, value: 'heart' },
  { label: { de: 'E-Mail', en: 'Mail' }, value: 'mail' },
  { label: { de: 'Telefon', en: 'Phone' }, value: 'phone' },
  { label: { de: 'Standort', en: 'Map pin' }, value: 'map-pin' },
  { label: { de: 'Schild (Sicherheit)', en: 'Shield' }, value: 'shield' },
  { label: { de: 'Blitz', en: 'Zap' }, value: 'zap' },
  { label: { de: 'Personen', en: 'Users' }, value: 'users' },
  { label: { de: 'Person', en: 'User' }, value: 'user' },
  { label: { de: 'Uhr', en: 'Clock' }, value: 'clock' },
  { label: { de: 'Kalender', en: 'Calendar' }, value: 'calendar' },
  { label: { de: 'Glühbirne (Idee)', en: 'Lightbulb' }, value: 'lightbulb' },
  { label: { de: 'Rakete', en: 'Rocket' }, value: 'rocket' },
  { label: { de: 'Zielscheibe', en: 'Target' }, value: 'target' },
  { label: { de: 'Diagramm steigend', en: 'Trending up' }, value: 'trending-up' },
  { label: { de: 'Balkendiagramm', en: 'Bar chart' }, value: 'chart-bar' },
  { label: { de: 'Zahnrad', en: 'Settings' }, value: 'settings' },
  { label: { de: 'Werkzeug', en: 'Wrench' }, value: 'wrench' },
  { label: { de: 'Globus', en: 'Globe' }, value: 'globe' },
  { label: { de: 'Haus', en: 'Home' }, value: 'house' },
  { label: { de: 'Gebäude', en: 'Building' }, value: 'building-2' },
  { label: { de: 'Aktentasche', en: 'Briefcase' }, value: 'briefcase' },
  { label: { de: 'Dokument', en: 'File' }, value: 'file-text' },
  { label: { de: 'Buch', en: 'Book' }, value: 'book-open' },
  { label: { de: 'Abschlusshut', en: 'Graduation cap' }, value: 'graduation-cap' },
  { label: { de: 'Auszeichnung', en: 'Award' }, value: 'award' },
  { label: { de: 'Daumen hoch', en: 'Thumbs up' }, value: 'thumbs-up' },
  { label: { de: 'Sprechblase', en: 'Message' }, value: 'message-circle' },
  { label: { de: 'Info', en: 'Info' }, value: 'info' },
  { label: { de: 'Fragezeichen', en: 'Help' }, value: 'circle-help' },
  { label: { de: 'Warnung', en: 'Alert' }, value: 'triangle-alert' },
  { label: { de: 'Schloss', en: 'Lock' }, value: 'lock' },
  { label: { de: 'Schlüssel', en: 'Key' }, value: 'key' },
  { label: { de: 'Einkaufswagen', en: 'Shopping cart' }, value: 'shopping-cart' },
  { label: { de: 'Geschenk', en: 'Gift' }, value: 'gift' },
  { label: { de: 'LKW (Versand)', en: 'Truck' }, value: 'truck' },
  { label: { de: 'Recycling', en: 'Recycle' }, value: 'recycle' },
  { label: { de: 'Blatt (Natur)', en: 'Leaf' }, value: 'leaf' },
  { label: { de: 'Sonne', en: 'Sun' }, value: 'sun' },
  { label: { de: 'Pfeil rechts', en: 'Arrow right' }, value: 'arrow-right' },
] as const

export type IconName = (typeof iconOptions)[number]['value']

type IconFieldArgs = {
  name?: string
  overrides?: Partial<Field>
}

/** Select field with the curated icon set (rendered via src/components/Icon). */
export const iconField = ({ name = 'icon', overrides = {} }: IconFieldArgs = {}): Field =>
  deepMerge(
    {
      name,
      type: 'select',
      label: { de: 'Icon', en: 'Icon' },
      options: [...iconOptions],
    } as Field,
    overrides,
  )
