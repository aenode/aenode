/*
  Warnings:

  - You are about to drop the column `uuid` on the `permissions` table. All the data in the column will be lost.
  - You are about to drop the column `uuid` on the `roles` table. All the data in the column will be lost.
  - You are about to drop the column `uuid` on the `user_permissions` table. All the data in the column will be lost.
  - You are about to drop the column `uuid` on the `user_roles` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "permissions_uuid_key";

-- DropIndex
DROP INDEX "roles_uuid_key";

-- DropIndex
DROP INDEX "user_permissions_uuid_key";

-- DropIndex
DROP INDEX "user_roles_uuid_key";

-- AlterTable
ALTER TABLE "permissions" DROP COLUMN "uuid";

-- AlterTable
ALTER TABLE "roles" DROP COLUMN "uuid";

-- AlterTable
ALTER TABLE "user_permissions" DROP COLUMN "uuid";

-- AlterTable
ALTER TABLE "user_roles" DROP COLUMN "uuid";
