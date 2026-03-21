import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getAIInsights = async (req: Request, res: Response) => {
  try {
    // 1. Monthly Spend Summary (Mocked logic)
    const currentMonthSpend = await prisma.request.aggregate({
      where: {
        status: 'APPROVED',
        createdAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        },
      },
      _sum: { amount: true },
    });

    // 2. Top Vendor Detection
    const vendorsWithSpend = await prisma.vendor.findMany({
      include: {
        requests: {
          where: { status: 'APPROVED' },
          select: { amount: true },
        },
      },
    });

    const vendorSpend = vendorsWithSpend.map(v => ({
      name: v.name,
      total: v.requests.reduce((sum, r) => sum + r.amount, 0),
    })).sort((a, b) => b.total - a.total);

    res.json({
      spendSummary: {
        total: currentMonthSpend._sum.amount || 0,
        change: '+14.2%', // Mocked trend
      },
      topVendors: vendorSpend.slice(0, 3),
      anomalies: [
        { category: 'Software Licenses', detected: 'Potential duplicate vendors found.' },
      ],
    });
  } catch (error) {
    res.status(500).json({ message: 'AI Engine Error' });
  }
};

export const handleAIChat = async (req: Request, res: Response) => {
  const { message } = req.body;
  try {
    // Simple rule-based mock for "Insight 4"
    let response = "I'm analyzing the procurement database...";

    if (message.toLowerCase().includes('spend on')) {
      const vendorName = message.split('on').pop().trim();
      const vendor = await prisma.vendor.findFirst({
        where: { name: { contains: vendorName, mode: 'insensitive' } },
        include: { requests: { where: { status: 'APPROVED' } } }
      });

      if (vendor) {
        const total = vendor.requests.reduce((sum, r) => sum + r.amount, 0);
        response = `Total approved spend for ${vendor.name} is $${total.toLocaleString()}.`;
      } else {
        response = `I couldn't find a vendor matching "${vendorName}" in the active ledger.`;
      }
    } else {
      response = "Sovereign Insight: Based on the current budget velocity, we are projected to have a surplus of 4.2% in CAPEX for Q4.";
    }

    res.json({ response });
  } catch (error) {
    res.status(500).json({ message: 'AI Engine Error' });
  }
};
