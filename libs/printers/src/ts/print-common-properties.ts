import { alignAndJoinLines } from '../common/join.js';

export function printCommonReadProperties() {
  return alignAndJoinLines([
    '@Prop()',
    'id: number',
    '@Prop()',
    'createdAt: Date',
    '@Prop()',
    'updatedAt: Date',
    '@Prop()',
    'isActive: boolean',
  ]);
}
