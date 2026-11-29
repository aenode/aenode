-- AlterTable
ALTER TABLE "otps" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "notes" JSONB,
ADD COLUMN     "tags" TEXT[];
