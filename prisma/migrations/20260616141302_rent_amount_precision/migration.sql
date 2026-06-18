/*
  Warnings:

  - You are about to alter the column `rentAmount` on the `property_members` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(10,2)`.

*/
-- AlterTable
ALTER TABLE "property_members" ALTER COLUMN "rentAmount" SET DATA TYPE DECIMAL(10,2);
