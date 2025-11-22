// skillhub-backend/controllers/peserta.controller.ts
import { Request, Response } from 'express';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

// --- CRUD PESERTA ---
export const getAllPeserta = async (req: Request, res: Response) => {
    try {
        const data = await prisma.peserta.findMany();
        res.json({
            status: "success",
            message: "berhasil get semua peserta",
            data: data
        });
    } catch (e) { res.status(500).send({ message: "Error fetching peserta." }); }
};

export const getPesertaDetail = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const data = await prisma.peserta.findUnique({
            where: { id: Number(id) },   // convert ke number jika tipe id adalah Int
        });

        if (!data) {
            return res.status(404).json({
                status: "failed",
                message: "Kelas tidak ditemukan",
                data: null
            });
        }

        res.json({
            status: "success",
            message: "Berhasil fetch peserta",
            data: data
        });

    } catch (e) { res.status(500).send({ message: "Error fetching peserta." }); }
};

export const addPeserta = async (req: Request, res: Response) => {
    try {
        await prisma.peserta.create({ data: req.body });
        res.status(201).json({
            status: "success",
            message: "berhasil add peserta"
        });
    } catch (e) { res.status(400).send({ message: "Email sudah terdaftar atau input tidak valid." }); }
};

export const editPeserta = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        await prisma.peserta.update({
            where: { id },
            data: req.body,
        });
        res.json({
            status: "success",
            message: "Berhasil edit peserta",
        });
    } catch (e) { res.status(404).send({ message: "peserta tidak ditemukan." }); }
};

export const deletePeserta = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        await prisma.peserta.delete({ where: { id } });
        res.status(200).json({
            status: "success",
            message: "Peserta terkait dihapus."
        });
    } catch (e) { res.status(404).send({ message: "Peserta tidak ditemukan." }); }
};

// --- LOGIKA RELASI M:M ---
// export const getEnrolledClasses = async (req: Request, res: Response) => {
//     const pesertaId = parseInt(req.params.pesertaId);
//     try {
//         const classes = await prisma.enrollment.findMany({
//             where: { pesertaId },
//             include: { kelas: true },
//         });
//         res.json(classes.map(e => e.kelas)); 
//     } catch (e) { res.status(500).send({ message: "Gagal mengambil pendaftaran." }); }
// };

// export const enrollPeserta = async (req: Request, res: Response) => {
//     const { pesertaId, classId } = req.body;
//     try {
//         await prisma.enrollment.create({ data: { pesertaId, classId } });
//         res.status(201).send({ message: "Pendaftaran berhasil." });
//     } catch (e) {
//         res.status(400).send({ message: 'Peserta sudah terdaftar di kelas ini atau ID tidak valid.' });
//     }
// };

// export const removeEnrollment = async (req: Request, res: Response) => {
//     const { pesertaId, classId } = req.body;
//     try {
//         await prisma.enrollment.delete({
//             where: { pesertaId_classId: { pesertaId, classId } },
//         });
//         res.status(200).send({ message: 'Pembatalan berhasil.' });
//     } catch (e) { res.status(404).send({ message: 'Pendaftaran tidak ditemukan.' }); }
// };