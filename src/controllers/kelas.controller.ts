// skillhub-backend/controllers/kelas.controller.ts
import { Request, Response } from 'express';
// import prisma from '../models/data';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

// GET /api/kelas
export const getAllKelas = async (req: Request, res: Response) => {
    try {
        const data = await prisma.kelas.findMany();
        res.json({
            "status": "success",
            "message": "berhasil fetch kelas",
            "data": data
        });
    } catch (e) { res.status(500).send({ message: "Error fetching kelas." }); }
};

export const getKelasDetail = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const data = await prisma.kelas.findUnique({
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
            message: "Berhasil fetch kelas",
            data: data
        });

    } catch (e) { res.status(500).send({ message: "Error fetching kelas." }); }
};

// POST /api/kelas
export const addKelas = async (req: Request, res: Response) => {
    try {
        await prisma.kelas.create({ data: req.body });
        res.status(201).json({
            status: "success",
            message: "Berhasil create kelas",
        });
    } catch (e) { res.status(400).send({ message: "Gagal menambahkan kelas." }); }
};

// PATCH /api/kelas/:id
export const editKelas = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        await prisma.kelas.update({
            where: { id },
            data: req.body,
        });
        res.status(200).json({
            status: "success",
            message: "Berhasil edit kelas",
        });
    } catch (e) { res.status(404).send({ message: "Kelas tidak ditemukan." }); }
};

// DELETE /api/kelas/:id
export const deleteKelas = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    try {
        await prisma.kelas.delete({ where: { id } });
        res.status(200).json({
            status: "success",
            message: "berhasil delete kelas"
         });
    } catch (e) { res.status(404).send({ message: "Kelas tidak ditemukan." }); }
};