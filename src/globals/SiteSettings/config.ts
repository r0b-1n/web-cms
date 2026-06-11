import type { GlobalConfig } from 'payload'

import { isAdminFieldLevel } from '@/access/isAdmin'
import { logGlobalChange } from '@/utilities/logActivity'
import { revalidateSiteSettings } from './hooks/revalidateSiteSettings'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { de: 'Website-Einstellungen', en: 'Site Settings' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'Meine Website',
      localized: true,
      label: { de: 'Name der Website', en: 'Site Name' },
      admin: {
        description: {
          de: 'Erscheint im Browser-Tab und in Suchergebnissen hinter dem Seitentitel',
          en: 'Shown in the browser tab and search results after the page title',
        },
      },
    },
    {
      name: 'defaultOGImage',
      type: 'upload',
      relationTo: 'media',
      label: { de: 'Standard-Vorschaubild (Social Media)', en: 'Default OG Image' },
      admin: {
        description: {
          de: 'Wird verwendet, wenn eine Seite kein eigenes SEO-Bild hat (empfohlen 1200×630px)',
          en: 'Used when a page has no SEO image of its own (recommended 1200×630px)',
        },
      },
    },
    {
      name: 'contact',
      type: 'group',
      label: { de: 'Kontaktdaten', en: 'Contact' },
      fields: [
        { name: 'email', type: 'email', label: { de: 'E-Mail', en: 'Email' } },
        { name: 'phone', type: 'text', label: { de: 'Telefon', en: 'Phone' } },
        {
          name: 'address',
          type: 'textarea',
          localized: true,
          label: { de: 'Adresse', en: 'Address' },
        },
      ],
    },
    {
      name: 'legal',
      type: 'group',
      label: { de: 'Rechtliches', en: 'Legal' },
      fields: [
        {
          name: 'imprintPage',
          type: 'relationship',
          relationTo: 'pages',
          label: { de: 'Impressum-Seite', en: 'Imprint page' },
          admin: {
            description: {
              de: 'Wird automatisch im Footer verlinkt. Als normale Seite anlegen und hier auswählen.',
              en: 'Linked automatically in the footer.',
            },
          },
        },
        {
          name: 'privacyPage',
          type: 'relationship',
          relationTo: 'pages',
          label: { de: 'Datenschutzerklärung-Seite', en: 'Privacy policy page' },
          admin: {
            description: {
              de: 'Wird im Footer, im Cookie-Banner und unter Formularen verlinkt.',
              en: 'Linked in footer, consent banner and below forms.',
            },
          },
        },
      ],
    },
    {
      name: 'maintenance',
      type: 'group',
      label: { de: 'Wartungsmodus', en: 'Maintenance mode' },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: false,
          label: { de: 'Wartungsmodus aktivieren', en: 'Enable maintenance mode' },
          admin: {
            description: {
              de: 'Besucher sehen nur eine Hinweisseite. Angemeldete Benutzer sehen die Website weiterhin.',
              en: 'Visitors see a notice page. Logged-in users keep seeing the site.',
            },
          },
        },
        {
          name: 'message',
          type: 'textarea',
          localized: true,
          label: { de: 'Hinweistext', en: 'Message' },
          defaultValue: 'Wir sind bald wieder für Sie da.',
        },
      ],
    },
    {
      name: 'tracking',
      type: 'group',
      label: { de: 'Statistik / Tracking', en: 'Tracking' },
      fields: [
        {
          name: 'gaMeasurementId',
          type: 'text',
          label: { de: 'Google-Analytics-Mess-ID', en: 'Google Analytics Measurement ID' },
          admin: {
            description: {
              de: 'Format "G-XXXXXXXXXX". Leer lassen = kein Analytics. Lädt erst nach Einwilligung im Cookie-Banner.',
              en: 'Format "G-XXXXXXXXXX". Empty = no analytics. Loads only after consent.',
            },
          },
        },
      ],
    },
    {
      name: 'codeSnippets',
      type: 'group',
      label: { de: 'Code-Snippets (nur Administratoren)', en: 'Code snippets (admins only)' },
      fields: [
        {
          name: 'head',
          type: 'code',
          label: { de: 'Code am Seitenanfang', en: 'Code at top of page' },
          access: {
            create: isAdminFieldLevel,
            update: isAdminFieldLevel,
          },
          admin: {
            language: 'html',
            description: {
              de: 'Achtung: wird ungefiltert auf jeder Seite ausgegeben. Tracking-Skripte gehören in den Consent-Flow (Statistik/Tracking), nicht hierher.',
              en: 'Caution: rendered unfiltered on every page. Tracking scripts belong in the consent flow, not here.',
            },
          },
        },
        {
          name: 'bodyEnd',
          type: 'code',
          label: { de: 'Code vor </body>', en: 'Code before </body>' },
          access: {
            create: isAdminFieldLevel,
            update: isAdminFieldLevel,
          },
          admin: {
            language: 'html',
            description: {
              de: 'Achtung: wird ungefiltert auf jeder Seite ausgegeben.',
              en: 'Caution: rendered unfiltered on every page.',
            },
          },
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: { de: 'Social-Media-Profile', en: 'Social Links' },
      labels: {
        singular: { de: 'Profil', en: 'Profile' },
        plural: { de: 'Profile', en: 'Profiles' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          label: { de: 'Plattform', en: 'Platform' },
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'X (Twitter)', value: 'x' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: { de: 'URL', en: 'URL' },
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateSiteSettings, logGlobalChange('site-settings')],
  },
}
