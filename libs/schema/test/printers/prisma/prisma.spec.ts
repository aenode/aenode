import { prisma } from '../../../src/lib/printers/prisma/prisma.js';

describe('prisma', () => {
  it('should print prisma schema', () => {
    expect(prisma({ name: 'project' })).contains('postgresql');
  });
});
