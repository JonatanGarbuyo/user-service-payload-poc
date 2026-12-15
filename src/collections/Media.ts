import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: ({ req }) => Boolean(req.user && 'role' in req.user && (Array.isArray(req.user.role) ? req.user.role.includes('admin') : req.user.role === 'admin')),
    create: ({ req }) => Boolean(req.user && 'role' in req.user && (Array.isArray(req.user.role) ? req.user.role.includes('admin') : req.user.role === 'admin')),
    update: ({ req }) => Boolean(req.user && 'role' in req.user && (Array.isArray(req.user.role) ? req.user.role.includes('admin') : req.user.role === 'admin')),
    delete: ({ req }) => Boolean(req.user && 'role' in req.user && (Array.isArray(req.user.role) ? req.user.role.includes('admin') : req.user.role === 'admin')),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    // These are not supported on Workers yet due to lack of sharp
    crop: false,
    focalPoint: false,
  },
}
