import { alignAndJoinLines } from '../common/join.js';

export function prismaCommonFields() {
  return alignAndJoinLines([
    `id Int @id @default(autoincrement())`,
    `createdAt DateTime @default(now()) @map("created_at")`,
    `updatedAt DateTime @updatedAt @map("updated_at")`,
    `isActive  Boolean  @default(true) @map("is_active")`,
  ]);
}
