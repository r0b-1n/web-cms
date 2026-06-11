import type { CollectionConfig } from 'payload'

import { createBreadcrumbsField, createParentField } from '@payloadcms/plugin-nested-docs'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Accordion } from '../../blocks/Accordion/config'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Cards } from '../../blocks/Cards/config'
import { Columns } from '../../blocks/Columns/config'
import { Content } from '../../blocks/Content/config'
import { CustomHtml } from '../../blocks/CustomHtml/config'
import { Divider } from '../../blocks/Divider/config'
import { Embed } from '../../blocks/Embed/config'
import { FormBlock } from '../../blocks/Form/config'
import { Gallery } from '../../blocks/Gallery/config'
import { ImageText } from '../../blocks/ImageText/config'
import { LogoMarquee } from '../../blocks/LogoMarquee/config'
import { Logos } from '../../blocks/Logos/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Notice } from '../../blocks/Notice/config'
import { Pricing } from '../../blocks/Pricing/config'
import { Quote } from '../../blocks/Quote/config'
import { Slider } from '../../blocks/Slider/config'
import { Stats } from '../../blocks/Stats/config'
import { Tabs } from '../../blocks/Tabs/config'
import { Team } from '../../blocks/Team/config'
import { Timeline } from '../../blocks/Timeline/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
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
              blocks: [
                Content,
                ImageText,
                Cards,
                MediaBlock,
                Gallery,
                Accordion,
                Quote,
                Logos,
                CallToAction,
                Archive,
                FormBlock,
                Divider,
                Columns,
                Slider,
                LogoMarquee,
                Embed,
                Tabs,
                Timeline,
                Stats,
                Team,
                Pricing,
                Notice,
                CustomHtml,
              ],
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
    beforeChange: [populatePublishedAt, computePagePath],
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
