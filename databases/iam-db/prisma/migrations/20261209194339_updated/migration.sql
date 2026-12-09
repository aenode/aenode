/*
  Warnings:

  - You are about to drop the `otps` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "otps" DROP CONSTRAINT "otps_user_id_fkey";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "otpSecret" TEXT;

-- DropTable
DROP TABLE "otps";
