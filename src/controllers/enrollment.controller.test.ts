// src/controllers/enrollment.controller.test.ts

jest.mock('../prisma', () => require('../__mocks__/prisma'));
const prisma = require('../prisma');
const mockRes = require('../helpers/mockResponse');

const {
    getEnrolledClasses,
    getEnrolledPeserta,
    enrollPeserta,
    removeEnrollment
} = require('./enrollment.controller');

describe('Enrollment Controller', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('getEnrolledClasses - success', async () => {
        const req: any = { params: { pesertaId: '1' } };
        const res = mockRes();

        prisma.enrollment.findMany.mockResolvedValue([
            { pesertaId: 1, kelasId: 101, kelas: { id: 101, nama: 'Web Dev' } }
        ]);

        await getEnrolledClasses(req, res);

        expect(prisma.enrollment.findMany).toHaveBeenCalledWith({
            where: { pesertaId: 1 },
            include: { kelas: true }
        });
        expect(res.json).toHaveBeenCalledWith([{ id: 101, nama: 'Web Dev' }]);
    });

    test('getEnrolledPeserta - success', async () => {
        const req: any = { params: { classId: '101' } };
        const res = mockRes();

        prisma.enrollment.findMany.mockResolvedValue([
            { pesertaId: 1, kelasId: 101, peserta: { id: 1, nama: 'Budi' } }
        ]);

        await getEnrolledPeserta(req, res);

        expect(prisma.enrollment.findMany).toHaveBeenCalledWith({
            where: { kelasId: 101 },
            include: { peserta: true }
        });
        expect(res.json).toHaveBeenCalledWith([{ id: 1, nama: 'Budi' }]);
    });

    test('enrollPeserta - success', async () => {
        const body = { pesertaId: 2, classId: 202 };
        const req: any = { body };
        const res = mockRes();

        const created = { id: 123, pesertaId: 2, kelasId: 202 };
        prisma.enrollment.create.mockResolvedValue(created);

        await enrollPeserta(req, res);

        expect(prisma.enrollment.create).toHaveBeenCalledWith({ data: body });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(created);
    });

    test('removeEnrollment - success (by id param)', async () => {
        const req: any = { params: { id: '55' } };
        const res = mockRes();

        prisma.enrollment.delete.mockResolvedValue({ id: 55 });

        await removeEnrollment(req, res);

        expect(prisma.enrollment.delete).toHaveBeenCalledWith({ where: { id: 55 } });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.send).toHaveBeenCalledWith({ message: 'Pembatalan berhasil.' });
    });
});
