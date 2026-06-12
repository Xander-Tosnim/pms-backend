-- AlterEnum
ALTER TYPE "MemberRole" ADD VALUE 'OWNER';

-- AlterTable
ALTER TABLE "property_members" ALTER COLUMN "updatedAt" DROP NOT NULL;
