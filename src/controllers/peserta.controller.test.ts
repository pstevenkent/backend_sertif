// src/controllers/peserta.controller.test.ts
// Tests for peserta.controller.ts (uses CommonJS style to make Jest/module-mock ordering safe)

jest.mock('../prisma', () => require('../__mocks__/prisma')); // MUST be before requiring controller
const prisma = require('../prisma');
const mockRes = require('../helpers/mockResponse');

const {
    getAllPeserta,
    getPesertaDetail,
    addPeserta,
    editPeserta,
    deletePeserta
} = require('./peserta.controller');

describe('Peserta Controller', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('getAllPeserta - success', async () => {
        const req: any = {};
        const res = mockRes();

        const mockData = [{ id: 1, nama: 'Budi', email: 'budi@mail.com' }];
        prisma.peserta.findMany.mockResolvedValue(mockData);

        await getAllPeserta(req, res);

        expect(prisma.peserta.findMany).toHaveBeenCalled();
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "berhasil get semua peserta",
            data: mockData
        });
    });

    test('getPesertaDetail - success', async () => {
        const req: any = { params: { id: '1' } };
        const res = mockRes();

        const mockItem = { id: 1, nama: 'Budi', email: 'budi@mail.com' };
        prisma.peserta.findUnique.mockResolvedValue(mockItem);

        await getPesertaDetail(req, res);

        expect(prisma.peserta.findUnique).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Berhasil fetch peserta",
            data: mockItem
        });
    });

    test('addPeserta - success', async () => {
        const newPeserta = { nama: 'New', email: 'new@mail.com', nomor_hp: '456' };
        const req: any = { body: newPeserta };
        const res = mockRes();

        prisma.peserta.create.mockResolvedValue({ id: 2, ...newPeserta });

        await addPeserta(req, res);

        expect(prisma.peserta.create).toHaveBeenCalledWith({ data: newPeserta });
        expect(res.status).toHaveBeenCalledWith(201);
    });

    test('editPeserta - success', async () => {
        const updateData = { nama: 'Baru' };
        const req: any = { params: { id: '1' }, body: updateData };
        const res = mockRes();

        prisma.peserta.update.mockResolvedValue({ id: 1, ...updateData });

        await editPeserta(req, res);

        expect(prisma.peserta.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: updateData
        });
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Berhasil edit peserta",
        });
    });

    test('deletePeserta - success', async () => {
        const req: any = { params: { id: '1' } };
        const res = mockRes();

        prisma.peserta.delete.mockResolvedValue({ id: 1 });

        await deletePeserta(req, res);

        expect(prisma.peserta.delete).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(res.status).toHaveBeenCalledWith(200);
    });
});
