import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { de } from '@payloadcms/translations/languages/de'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { ActivityLog } from './collections/ActivityLog'
import { Categories } from './collections/Categories'
import { NotFoundLog } from './collections/NotFoundLog'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Popups } from './collections/Popups'
import { Posts } from './collections/Posts'
import { Templates } from './collections/Templates'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { SiteSettings } from './globals/SiteSettings/config'
import { stockImport } from './endpoints/stockImport'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { defaultLocale, localeLabels, locales } from './i18n/locales'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      afterNavLinks: ['/components/admin/StockImagesNavLink#StockImagesNavLink'],
      views: {
        stockImages: {
          Component: '/components/admin/StockImagesView#StockImagesView',
          path: '/stock-bilder',
        },
      },
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  // Admin UI language (content locales are configured under `localization`)
  i18n: {
    fallbackLanguage: 'de',
    supportedLanguages: { de, en },
  },
  localization: {
    locales: locales.map((code) => ({ label: localeLabels[code], code })),
    defaultLocale,
    fallback: true,
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
  }),
  // Form emails go through the company SMTP relay; without SMTP_HOST
  // (local dev) Payload logs emails to the console instead of sending.
  ...(process.env.SMTP_HOST
    ? {
        email: nodemailerAdapter({
          defaultFromAddress: process.env.EMAIL_FROM || 'noreply@example.com',
          defaultFromName: process.env.EMAIL_FROM_NAME || 'Website',
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            ...(process.env.SMTP_USER
              ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } }
              : {}),
          },
        }),
      }
    : {}),
  collections: [Pages, Posts, Media, Categories, Templates, Popups, Users, ActivityLog, NotFoundLog],
  cors: [getServerSideURL()].filter(Boolean),
  endpoints: [stockImport],
  globals: [Header, Footer, SiteSettings],
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
    // Self-hosted always-on process: run queued jobs (e.g. scheduled
    // publishing) every minute without an external cron.
    autoRun: [
      {
        cron: '* * * * *',
        queue: 'default',
      },
    ],
    shouldAutoRun: () => true,
  },
})
