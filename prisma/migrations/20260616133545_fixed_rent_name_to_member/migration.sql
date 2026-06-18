/*
  Warnings:

  - You are about to drop the column `rentAmoutn` on the `property_members` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "property_members" DROP COLUMN "rentAmoutn",
ADD COLUMN     "rentAmount" DECIMAL(65,30);
