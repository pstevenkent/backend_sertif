/*
  Warnings:

  - The primary key for the `enrollment` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[pesertaId,kelasId]` on the table `enrollment` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "enrollment" DROP CONSTRAINT "enrollment_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "enrollment_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "enrollment_pesertaId_kelasId_key" ON "enrollment"("pesertaId", "kelasId");
