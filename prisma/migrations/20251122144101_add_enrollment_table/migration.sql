-- CreateTable
CREATE TABLE "enrollment" (
    "pesertaId" INTEGER NOT NULL,
    "kelasId" INTEGER NOT NULL,

    CONSTRAINT "enrollment_pkey" PRIMARY KEY ("pesertaId","kelasId")
);

-- AddForeignKey
ALTER TABLE "enrollment" ADD CONSTRAINT "enrollment_pesertaId_fkey" FOREIGN KEY ("pesertaId") REFERENCES "peserta"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enrollment" ADD CONSTRAINT "enrollment_kelasId_fkey" FOREIGN KEY ("kelasId") REFERENCES "kelas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
