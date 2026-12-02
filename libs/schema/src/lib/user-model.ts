import type { ModelSchema } from './schema.js';

export const UserModel: ModelSchema = {
  name: 'User',
  fields: {
    username: { name: '', type: 'string' },
    some: { type: 'string' },
  },
};
