// jest.config.js
module.exports = {
    // Menggunakan ts-jest untuk memproses file TypeScript
    preset: 'ts-jest',
    // Lingkungan testing adalah Node.js
    testEnvironment: 'node',
    // Direktori di mana Jest akan mencari file tes
    roots: ['<rootDir>/src'], 
    // Pola untuk mengidentifikasi file tes
    testMatch: ['**/*.test.ts'], 
    // Mengabaikan folder yang dihasilkan oleh Prisma
    modulePathIgnorePatterns: [
      "<rootDir>/node_modules/@prisma/client"
    ],
  };