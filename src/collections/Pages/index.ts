import type { CollectionConfig } from 'payload'

import { createBreadcrumbsField, createParentField } from '@payloadcms/plugin-nested-docs'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { pageBlocks } from '../../blocks/pageBlocks'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { applyTemplate } from './hooks/applyTemplate'
import { computePagePath } from './hooks/computePagePath'
import { logChange, logDelete } from '../../utilities/logActivity'
import { resavePathsAcrossLocales } from './hooks/resavePathsAcrossLocales'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  trash: true,
  labels: {
    singular: { de: 'Seite', en: 'Page' },
    plural: { de: 'Seiten', en: 'Pages' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
    path: true,
  },
  admin: {
    defaultColumns: ['title', 'path', 'updatedAt'],
    livePreview: {
      url: ({ data, locale, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          path: data?.path,
          collection: 'pages',
          locale: locale?.code,
          req,
        }),
    },
    preview: (data, { locale, req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        path: data?.path as string,
        collection: 'pages',
        locale,
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: { de: 'Titel', en: 'Title' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: pageBlocks,
              required: true,
              localized: true,
              label: { de: 'Seitenaufbau', en: 'Layout' },
              labels: {
                singular: { de: 'Block', en: 'Block' },
                plural: { de: 'Blöcke', en: 'Blocks' },
              },
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: { de: 'Inhalt', en: 'Content' },
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
              overrides: { localized: true },
            }),
            MetaImageField({
              relationTo: 'media',
              overrides: { localized: true },
            }),

            MetaDescriptionField({ overrides: { localized: true } }),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: { de: 'Veröffentlicht am', en: 'Published At' },
      admin: {
        position: 'sidebar',
      },
    },
    slugField({ localized: true }),
    createParentField('pages', {
      admin: {
        position: 'sidebar',
      },
      label: { de: 'Übergeordnete Seite', en: 'Parent page' },
    }),
    createBreadcrumbsField('pages', {
      label: { de: 'Brotkrumen', en: 'Breadcrumbs' },
      admin: {
        readOnly: true,
      },
    }),
    {
      name: 'template',
      type: 'relationship',
      relationTo: 'templates',
      label: { de: 'Vorlage', en: 'Template' },
      admin: {
        position: 'sidebar',
        description: {
          de: 'Nur bei neuen Seiten: kopiert den Seitenaufbau der Vorlage als Startpunkt.',
          en: 'New pages only: copies the template layout as a starting point.',
        },
      },
    },
    {
      name: 'path',
      type: 'text',
      index: true,
      localized: true,
      label: { de: 'Pfad', en: 'Path' },
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
  ],
  hooks: {
    afterChange: [resavePathsAcrossLocales, revalidatePage, logChange('pages')],
    beforeChange: [applyTemplate, populatePublishedAt, computePagePath],
    afterDelete: [revalidateDelete, logDelete('pages')],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
