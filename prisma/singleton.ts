// // prisma/singleton.ts
// import { PrismaClient } from '@prisma/client'
// import { mockDeep, mockReset } from 'jest-mock-extended';


// // Definisikan tipe untuk Prisma Client yang sudah dimock
// export const mockPrismaClient = mockDeep<PrismaClient>()

// // Perintah ini akan memastikan mock di-reset sebelum setiap test
// beforeEach(() => {
//   mockReset(mockPrismaClient)
// })

// // Ekspor Prisma Client yang sudah dimock untuk digunakan di test files
// // Note: Ini akan menimpa import PrismaClient() di controller
// // Jika kode Anda menggunakan import dari file 'data.ts', ganti nama file ini sesuai kebutuhan.
// // Karena controller Anda menggunakan `new PrismaClient()`, kita akan menimpa modulnya.

// // HANYA jika Anda ingin menimpa PrismaClient global (metode yang kurang bersih tapi berfungsi)
// // Untuk proyek yang lebih rapi, lebih baik menggunakan dependency injection, 
// // tetapi kita akan menggunakan metode mock module untuk kesederhanaan. 
// // Untuk testing ini, kita akan mengasumsikan controller Anda mengimpor Prisma dari file data.ts yang diekspor.