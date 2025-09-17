import {defineField, defineType} from 'sanity'

export const issueType = defineType({
  name: 'issue',
  title: 'Issue',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Issue Name',
      type: 'string',
      description: 'e.g., "Issue #1", "Spring 2024", etc.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'releaseDate',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
    }),
    defineField({
      name: 'issueNumber',
      title: 'Issue Number',
      type: 'number',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'editor',
      title: 'Editor',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
})
