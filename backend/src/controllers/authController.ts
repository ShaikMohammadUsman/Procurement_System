import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../prisma';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const lowerEmail = email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email: lowerEmail } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name, department: user.department },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department } });
  } catch (error) {
    console.error('[Login Error]:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const register = async (req: Request, res: Response) => {
  const { name, email, password, role, department } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role, department }
    });
    res.status(201).json({ message: 'User created' });
  } catch (error) {
    console.error('[Register Error]:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
