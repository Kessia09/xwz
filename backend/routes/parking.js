import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', authenticate, authorizeAdmin, async (req, res) => {
  try {
    const parking = await prisma.parking.create({ data: req.body });
    res.status(201).json(parking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', authenticate, async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const parks = await prisma.parking.findMany({
    skip: (page - 1) * limit,
    take: parseInt(limit)
  });
  res.json(parks);
});

export default router;