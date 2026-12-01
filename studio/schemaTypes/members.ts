import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'members',
    title: 'Členové',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Jméno a příjmení',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'isActive',
            title: 'Aktivní člen',
            description: 'Aktivní členové se zobrazují s fotkou na hlavní stránce, bývalí bez fotky v historii.',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'string',
        }),
        defineField({
            name: 'yearsActive',
            title: 'Roky působení',
            description: 'Např. 2015–2021 (zobrazí se u bývalých členů v historii).',
            type: 'string',
        }),
        defineField({
            name: 'image',
            title: 'Profilová fotka',
            type: 'image',
            options: { hotspot: true },
            hidden: ({ document }) => document?.isActive === false,
        }),
    ],
    preview: {
        select: {
            title: 'name',
            role: 'role',
            years: 'yearsActive',
            isActive: 'isActive',
            media: 'image',
        },
        prepare({ title, role, years, isActive, media }) {
            const status = isActive === false
                ? `Bývalý člen${years ? ` (${years})` : ''}`
                : 'Aktivní'

            return {
                title,
                subtitle: [status, role].filter(Boolean).join(' • '),
                media: isActive === false ? undefined : media,
            }
        },
    },
})