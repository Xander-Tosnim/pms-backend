-- CreateEnum
CREATE TYPE "UnitState" AS ENUM ('OCCUPIED', 'VACANT', 'UNDER_MAINTENANCE');

-- CreateTable
CREATE TABLE "units" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "floor" INTEGER,
    "state" "UnitState" NOT NULL DEFAULT 'VACANT',
    "rentAmount" DECIMAL(10,2),
    "occupiedBy" TEXT,

    CONSTRAINT "units_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "units" ADD CONSTRAINT "units_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "units" ADD CONSTRAINT "units_occupiedBy_fkey" FOREIGN KEY ("occupiedBy") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
