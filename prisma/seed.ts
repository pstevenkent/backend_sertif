// import { PrismaClient } from '@prisma/client';
// import { faker } from "@faker-js/faker"

// const prisma = new PrismaClient()

// async function main() {

//     for (let i = 0; i < 5; i++) {
//         await prisma.kelas.create({
//             data: {
//                 nama: faker.person.fullName(),
//                 deskripsi: "lorem ipsum dolor sit amet",
//                 instruktor: faker.person.fullName()
//             }
//         })
//     }

//     for (let i = 0; i < 5; i++) {
//         await prisma.peserta.create({
//             data: {
//                 nama: faker.person.fullName(),
//                 nomor_hp: faker.phone.number(),
//                 email: faker.internet.email()
//             }
//         })
//     }

//     for (let i = 0; i < 5; i++) {
//         await prisma.enrollment.create({
//             data: {
//                 kelasId: (i + 1),
//                 pesertaId: (i + 1)
//             }
//         })
//     }
// }

// main()
//     .then(async () => {
//         console.log("seeding finished")
//         await prisma.$disconnect()
//     })
//     .catch(async (e) => {
//         console.error("error")
//         await prisma.$disconnect()
//         process.exit(1)
//     })

// pstevenkent/backend_sertif/backend_sertif-be6f21f7a7e05cc6c8396ac9e8cc36bab7b2c901/prisma/seed.ts

import { PrismaClient } from '@prisma/client';
import { faker } from "@faker-js/faker"

const prisma = new PrismaClient()

async function main() {
    console.log("Start seeding...")

    // --- 1. HAPUS DATA LAMA (Opsional, untuk memastikan database bersih) ---
    await prisma.enrollment.deleteMany({})
    await prisma.kelas.deleteMany({})
    await prisma.peserta.deleteMany({})
    console.log("Old data cleaned up.")


    // --- 2. BUAT DATA KELAS dan SIMPAN HASILNYA ---
    const kelasData = [];
    for (let i = 0; i < 5; i++) {
        const newKelas = await prisma.kelas.create({
            data: {
                nama: `Kelas ${faker.commerce.department()} ${i + 1}`,
                deskripsi: faker.lorem.sentence(),
                instruktor: faker.person.fullName()
            }
        });
        kelasData.push(newKelas); // Simpan objek hasil (termasuk ID)
    }
    console.log(`Created ${kelasData.length} Kelas.`);


    // --- 3. BUAT DATA PESERTA dan SIMPAN HASILNYA ---
    const pesertaData = [];
    for (let i = 0; i < 5; i++) {
        const newPeserta = await prisma.peserta.create({
            data: {
                nama: faker.person.fullName(),
                nomor_hp: faker.phone.number(),
                email: faker.internet.email()
            }
        });
        pesertaData.push(newPeserta); // Simpan objek hasil (termasuk ID)
    }
    console.log(`Created ${pesertaData.length} Peserta.`);


    // --- 4. BUAT RELASI M:M DI TABEL ENROLLMENT ---
    // Logika Relasi:
    // Peserta 1 (pesertaData[0]) ikut Kelas 1, 2, dan 3
    // Peserta 2 (pesertaData[1]) ikut Kelas 1
    // Peserta 3 (pesertaData[2]) ikut Kelas 4 dan 5

    const enrollmentsToCreate = [
        // Peserta 1 mendaftar 3 kelas
        { pesertaId: pesertaData[0].id, kelasId: kelasData[0].id },
        { pesertaId: pesertaData[0].id, kelasId: kelasData[1].id },
        { pesertaId: pesertaData[0].id, kelasId: kelasData[2].id },

        // Peserta 2 mendaftar 1 kelas
        { pesertaId: pesertaData[1].id, kelasId: kelasData[0].id },

        // Peserta 3 mendaftar 2 kelas
        { pesertaId: pesertaData[2].id, kelasId: kelasData[3].id },
        { pesertaId: pesertaData[2].id, kelasId: kelasData[4].id },
    ];

    const enrollmentResults = [];
    for (const data of enrollmentsToCreate) {
        try {
            const result = await prisma.enrollment.create({ data });
            enrollmentResults.push(result);
        } catch (e) {
            console.warn(`Skipping enrollment for P:${data.pesertaId}, K:${data.kelasId} (May already exist).`);
        }
    }
    console.log(`Created ${enrollmentResults.length} Enrollments.`);
}

main()
    .then(async () => {
        console.log("seeding finished")
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error("error during seeding:", e)
        await prisma.$disconnect()
        process.exit(1)
    })