import React from 'react'

import { FormBlockClient, type FormBlockType } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { pageHref } from '@/utilities/pageHref'
import { defaultLocale, isLocale } from '@/i18n/locales'

/**
 * Server wrapper: resolves the privacy-policy link from site settings and
 * hands rendering to the existing client form.
 */
export const FormBlock: React.FC<
  {
    id?: string
    locale?: string
  } & FormBlockType
> = async (props) => {
  const locale = isLocale(props.locale) ? props.locale : defaultLocale
  const siteSettings = await getCachedGlobal('site-settings', 1, locale)().catch(() => null)
  const privacyHref = pageHref(siteSettings?.legal?.privacyPage, locale)

  return <FormBlockClient {...props} locale={locale} privacyHref={privacyHref} />
}
