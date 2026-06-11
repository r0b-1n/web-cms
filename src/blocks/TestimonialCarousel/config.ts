import type { Block } from 'payload'

import { blockSettings } from '@/fields/blockSettings'

export const TestimonialCarousel: Block = {
  slug: 'testimonialCarousel',
  dbName: 'testimonials',
  interfaceName: 'TestimonialCarouselBlock',
  fields: [
    {
      name: 'quotes',
      type: 'array',
      required: true,
      minRows: 1,
      label: { de: 'Kundenstimmen', en: 'Testimonials' },
      labels: {
        singular: { de: 'Kundenstimme', en: 'Testimonial' },
        plural: { de: 'Kundenstimmen', en: 'Testimonials' },
      },
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          required: true,
          label: { de: 'Zitat', en: 'Quote' },
        },
        {
          name: 'name',
          type: 'text',
          required: true,
          label: { de: 'Name', en: 'Name' },
        },
        {
          name: 'position',
          type: 'text',
          label: { de: 'Position / Firma', en: 'Position / Company' },
        },
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          label: { de: 'Foto (optional)', en: 'Photo (optional)' },
        },
      ],
    },
    blockSettings,
  ],
  labels: {
    plural: { de: 'Kundenstimmen-Karussells', en: 'Testimonial Carousels' },
    singular: { de: 'Kundenstimmen-Karussell', en: 'Testimonial Carousel' },
  },
}
