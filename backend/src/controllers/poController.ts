import { Request, Response } from 'express';
import { prisma } from '../index';

export const generatePO = async (req: Request, res: Response) => {
  const { requestId } = req.body;
  try {
    const request = await prisma.request.findUnique({
      where: { id: requestId },
      include: { vendor: true },
    });

    if (!request || request.status !== 'APPROVED') {
      return res.status(400).json({ message: 'Request must be approved to generate PO.' });
    }

    // Auto-increment po-number mock (e.g., PO-00001)
    const count = await prisma.purchaseOrder.count();
    const poNumber = `PO-${(count + 1).toString().padStart(5, '0')}`;

    const po = await prisma.purchaseOrder.create({
      data: {
        requestId,
        poNumber,
        vendorId: request.vendorId as string,
        amount: request.amount,
      },
    });

    // Update request status to PO_CREATED
    await prisma.request.update({
      where: { id: requestId },
      data: { status: 'PO_CREATED' },
    });

    res.status(201).json(po);
  } catch (error) {
    res.status(500).json({ message: 'PO Generation Error' });
  }
};

export const getPOs = async (req: Request, res: Response) => {
  try {
    const pos = await prisma.purchaseOrder.findMany({
      include: { vendor: true, request: true },
    });
    res.json(pos);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getPODetails = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const po = await prisma.purchaseOrder.findUnique({
      where: { id },
      include: { vendor: true, request: { include: { createdBy: true, approvals: { include: { approver: true } } } } },
    });
    if (!po) return res.status(404).json({ message: 'PO Not Found' });
    res.json(po);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
