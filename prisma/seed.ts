import { PrismaClient } from '@prisma/client';
import { faker } from "@faker-js/faker"

const prisma = new PrismaClient()

async function main() {

    for (let i = 0; i < 5; i++) {
        await prisma.kelas.create({
            data: {
                nama: faker.person.fullName(),
                deskripsi: "lorem ipsum dolor sit amet",
                instruktor: faker.person.fullName()
            }
        })
    }

    for (let i = 0; i < 5; i++) {
        await prisma.peserta.create({
            data: {
                nama: faker.person.fullName(),
                nomor_hp: faker.phone.number(),
                email: faker.internet.email()
            }
        })
    }
}

main()
    .then(async () => {
        console.log("seeding finished")
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error("error")
        await prisma.$disconnect()
        process.exit(1)
    })