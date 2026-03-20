import { Request, Response } from 'express';
import { prisma } from '../index';

export const createRequest = async (req: any, res: Response) => {
  const { title, description, amount, department, urgency, vendorId } = req.body;
  try {
    const request = await prisma.request.create({
      data: {
        title,
        description,
        amount,
        department,
        urgency,
        vendorId,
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
      include: { vendor: true, createdBy: true }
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
