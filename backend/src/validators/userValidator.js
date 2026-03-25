const { z } = require('zod');

const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long').max(100, 'Name must be at most 100 characters'),
    email: z.string().email('Invalid email address'),
  }),
});

const updateUserSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be numeric'),
  }),
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    email: z.string().email().optional(),
  }).refine((data) => data.name !== undefined || data.email !== undefined, {
    message: 'At least one field (name or email) must be provided for update',
  }),
});

const getUserSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'ID must be numeric'),
  }),
});

const deleteUserSchema = getUserSchema; // Reuse the params schema

const listUsersSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    sort: z.string().optional(),
    order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
    page: z.string().regex(/^\d+$/, 'Page must be numeric').optional(),
    limit: z.string().regex(/^\d+$/, 'Limit must be numeric').optional(),
  }),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  getUserSchema,
  deleteUserSchema,
  listUsersSchema,
};
