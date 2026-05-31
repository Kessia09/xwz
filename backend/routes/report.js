import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/entries', authenticate, async (req, res) => {
  const { startDate, endDate, page = 1, limit = 10 } = req.query;
  const logs = await prisma.vehicleLog.findMany({
    where: {
      entryDateTime: {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    },
    skip: (page - 1) * limit,
    take: parseInt(limit)
  });
  res.json(logs);
});

router.get('/exits', authenticate, async (req, res) => {
  const { startDate, endDate, page = 1, limit = 10 } = req.query;
  const logs = await prisma.vehicleLog.findMany({
    where: {
      exitDateTime: {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    },
    skip: (page - 1) * limit,
    take: parseInt(limit)
  });
  res.json(logs);
});

export default router;