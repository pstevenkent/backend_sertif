// src/controllers/kelas.controller.test.ts

jest.mock('../prisma', () => require('../__mocks__/prisma'));
const prisma = require('../prisma');
const mockRes = require('../helpers/mockResponse');

const {
    getAllKelas,
    getKelasDetail,
    addKelas,
    editKelas,
    deleteKelas
} = require('./kelas.controller');

describe('Kelas Controller', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('getAllKelas - success', async () => {
        const req: any = {};
        const res = mockRes();

        const data = [{ id: 1, nama: 'UI/UX' }];
        prisma.kelas.findMany.mockResolvedValue(data);

        await getAllKelas(req, res);

        expect(prisma.kelas.findMany).toHaveBeenCalled();
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "berhasil fetch kelas",
            data
        });
    });

    test('getKelasDetail - success', async () => {
        const req: any = { params: { id: '1' } };
        const res = mockRes();

        const item = { id: 1, nama: 'Web Dev' };
        prisma.kelas.findUnique.mockResolvedValue(item);

        await getKelasDetail(req, res);

        expect(prisma.kelas.findUnique).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Berhasil fetch kelas",
            data: item
        });
    });

    test('getKelasDetail - not found', async () => {
        const req: any = { params: { id: '999' } };
        const res = mockRes();

        prisma.kelas.findUnique.mockResolvedValue(null);

        await getKelasDetail(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ status: "failed" }));
    });

    test('addKelas - success', async () => {
        const body = { nama: 'Test', deskripsi: 'Desc', instruktor: 'Tester' };
        const req: any = { body };
        const res = mockRes();

        prisma.kelas.create.mockResolvedValue({ id: 2, ...body });

        await addKelas(req, res);

        expect(prisma.kelas.create).toHaveBeenCalledWith({ data: body });
        expect(res.status).toHaveBeenCalledWith(201);
    });

    test('editKelas - success', async () => {
        const body = { deskripsi: 'Advanced' };
        const req: any = { params: { id: '1' }, body };
        const res = mockRes();

        prisma.kelas.update.mockResolvedValue({ id: 1, ...body });

        await editKelas(req, res);

        expect(prisma.kelas.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: body
        });
        expect(res.status).toHaveBeenCalledWith(200);
    });

    test('deleteKelas - success', async () => {
        const req: any = { params: { id: '1' } };
        const res = mockRes();

        prisma.kelas.delete.mockResolvedValue({ id: 1 });

        await deleteKelas(req, res);

        expect(prisma.kelas.delete).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(res.status).toHaveBeenCalledWith(200);
    });
});
