// skillhub-backend/controllers/enrollment.controller.ts
import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

// GET /api/enrollments/peserta/:pesertaId (Tampilkan Kelas yang Diikuti Peserta)
export const getEnrolledClasses = async (req: Request, res: Response) => {
    const pesertaId = parseInt(req.params.pesertaId);
    try {
        const classes = await prisma.enrollment.findMany({
            where: { pesertaId },
            include: { kelas: true }, // Mengambil detail data Kelas
        });
        // Mengirim hanya data Kelas
        res.json(classes.map(e => e.kelas)); 
    } catch (e: any) { res.status(500).send({ message: "Gagal mengambil pendaftaran kelas." }); }
};

// GET /api/enrollments/kelas/:classId (Tampilkan Peserta dalam Kelas)
export const getEnrolledPeserta = async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId);
    try {
        const peserta = await prisma.enrollment.findMany({
            where: { classId },
            include: { peserta: true }, // Mengambil detail data Peserta
        });
        // Mengirim hanya data Peserta
        res.json(peserta.map(e => e.peserta)); 
    } catch (e: any) { res.status(500).send({ message: "Gagal mengambil data peserta kelas." }); }
};

// POST /api/enrollments (Mencatat Pendaftaran)
export const enrollPeserta = async (req: Request, res: Response) => {
    const { pesertaId, classId } = req.body;
    try {
        const newEnrollment = await prisma.enrollment.create({ data: { pesertaId, classId } });
        res.status(201).json(newEnrollment);
    } catch (e: any) {
        res.status(400).send({ message: 'Peserta sudah terdaftar di kelas ini atau ID tidak valid.' });
    }
};

// DELETE /api/enrollments (Menghapus Pendaftaran/Pembatalan)
export const removeEnrollment = async (req: Request, res: Response) => {
    const { pesertaId, classId } = req.body;
    try {
        await prisma.enrollment.delete({
            where: { pesertaId_classId: { pesertaId, classId } },
        });
        res.status(200).send({ message: 'Pembatalan berhasil.' });
    } catch (e: any) { res.status(404).send({ message: 'Pendaftaran tidak ditemukan.' }); }
};