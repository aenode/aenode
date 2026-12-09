/*
  Warnings:

  - You are about to drop the column `agent` on the `sessions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "sessions" DROP COLUMN "agent",
ADD COLUMN     "user_agent" VARCHAR(255),
ALTER COLUMN "ip_address" DROP NOT NULL;
