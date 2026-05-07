import { defineField, defineType } from 'sanity'

export const creator = defineType({
  name: 'creator',
  title: 'Creator',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
    }),
    defineField({
      name: 'hobby',
      title: 'Zuständiges Hobby',
      type: 'string',
      description: 'Für welches Hobby ist diese Person Creator?',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
    }),
    defineField({
      name: 'bild',
      title: 'Profilbild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'plattform', title: 'Plattform', type: 'string', options: { list: ['YouTube', 'Instagram', 'TikTok', 'Twitch', 'Twitter/X', 'Website'] } }),
            defineField({ name: 'url', title: 'URL', type: 'url' }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'hobby', media: 'bild' },
  },
})
