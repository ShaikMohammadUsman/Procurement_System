import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const createRequest = async (req: any, res: Response) => {
  const { title, description, amount, department, urgency, vendor, status } = req.body;
  try {
    let vendorRecord = null;
    if (vendor) {
      vendorRecord = await prisma.vendor.findFirst({ where: { name: vendor } });
      if (!vendorRecord) {
        vendorRecord = await prisma.vendor.create({
          data: { name: vendor, contact: '', email: '', category: 'General', paymentTerms: 'Net 30' }
        });
      }
    }

    const request = await prisma.request.create({
      data: {
        title,
        description,
        amount,
        department,
        urgency,
        vendorId: vendorRecord?.id,
        status: status || 'SUBMITTED',
        createdById: req.user.id,
      }
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getRequests = async (req: any, res: Response) => {
  try {
    const requests = await prisma.request.findMany({
      include: { vendor: true, createdBy: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getRequestDetails = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const request = await prisma.request.findUnique({
      where: { id },
      include: { vendor: true, createdBy: true, approvals: { include: { approver: true } } }
    });
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateRequestStatus = async (req: any, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const request = await prisma.request.update({
      where: { id },
      data: { status }
    });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateRequest = async (req: any, res: Response) => {
  const { id } = req.params;
  const { title, description, amount, department, urgency, vendor, status } = req.body;
  try {
    let vendorRecord = null;
    if (vendor) {
      vendorRecord = await prisma.vendor.findFirst({ where: { name: vendor } });
      if (!vendorRecord) {
        vendorRecord = await prisma.vendor.create({
          data: { name: vendor, contact: '', email: '', category: 'General', paymentTerms: 'Net 30' }
        });
      }
    }

    const request = await prisma.request.update({
      where: { id },
      data: { 
        title, 
        description, 
        amount, 
        department, 
        urgency, 
        ...(vendorRecord && { vendorId: vendorRecord.id }),
        ...(status && { status })
      }
    });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteRequest = async (req: any, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.approval.deleteMany({ where: { requestId: id } });
    await prisma.purchaseOrder.deleteMany({ where: { requestId: id } });
    await prisma.request.delete({ where: { id } });
    res.json({ message: 'Request deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
