// skillhub-backend/server.ts
import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv'; // <-- Perubahan Kunci: Import seluruh modul sebagai 'dotenv'
import apiRouter from "./src/index"

// Muat variabel lingkungan dari file .env
dotenv.config();

const app = express();
// Mengambil port dari .env atau default ke 3000
const PORT = process.env.PORT || 3000;

// --- Middleware ---
// Mengaktifkan CORS (penting agar frontend React bisa mengakses)
app.use(cors());
// Mengaktifkan body parser untuk membaca data JSON
app.use(express.json());

console.log(process.env.DATABASE_URL)

// --- Rute Utama ---
// Semua endpoint API akan diawali dengan /api
app.use('/api', apiRouter);

// Menjalankan Server
app.listen(PORT, () => {
    console.log(`Express Server berjalan di http://localhost:${PORT}`);
    console.log('Pastikan PostgreSQL dan Prisma sudah berjalan.');
});