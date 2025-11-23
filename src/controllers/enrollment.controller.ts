// skillhub-backend/controllers/enrollment.controller.ts
import { Request, Response } from 'express';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient()

import prisma from '../prisma';

export const getEnrolledClasses = async (req: Request, res: Response) => {
    const pesertaId = parseInt(req.params.pesertaId);
    try {
        const classes = await prisma.enrollment.findMany({
            where: { pesertaId },
            include: { kelas: true }, 
        });
        // Mengirim hanya data Kelas
        res.json(classes.map(e => e.kelas));
    } catch (e: any) { res.status(500).send({ message: "Gagal mengambil pendaftaran kelas." }); }
};

export const getEnrolledPeserta = async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId);
    try {
        const peserta = await prisma.enrollment.findMany({
            where: { kelasId: classId },
            include: { peserta: true }, // Mengambil detail data Peserta
        });
        // Mengirim hanya data Peserta
        res.json(peserta.map(e => e.peserta));
    } catch (e: any) { res.status(500).send({ message: "Gagal mengambil data peserta kelas." }); }
};

export const enrollPeserta = async (req: Request, res: Response) => {
    try {
        console.log("coba ada error disini bang")
        const newEnrollment = await prisma.enrollment.create({ data: req.body });
        res.status(201).json(newEnrollment);
    } catch (e: any) {
        console.log("ada error disini bang")
        res.status(400).send({ message: 'Peserta sudah terdaftar di kelas ini atau ID tidak valid.' });
    }
};

export const removeEnrollment = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await prisma.enrollment.delete({
            where: { id: Number(id) },
        });
        res.status(200).send({ message: 'Pembatalan berhasil.' });
    } catch (e: any) { res.status(404).send({ message: 'Pendaftaran tidak ditemukan.' }); }
};