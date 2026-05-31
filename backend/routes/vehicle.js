import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/entry', authenticate, async (req, res) => {
  try {
    const { plateNumber, parkingCode } = req.body;

    const parking = await prisma.parking.findUnique({ where: { code: parkingCode } });
    if (!parking || parking.availableSpaces <= 0) {
      return res.status(400).json({ message: 'No space available' });
    }

    const vehicle = await prisma.vehicleLog.create({
      data: { plateNumber, parkingCode }
    });

    await prisma.parking.update({
      where: { code: parkingCode },
      data: { availableSpaces: { decrement: 1 } }
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/exit', authenticate, async (req, res) => {
  try {
    const { plateNumber, parkingCode } = req.body;

    const log = await prisma.vehicleLog.findFirst({
      where: { plateNumber, parkingCode, exitDateTime: null }
    });

    if (!log) return res.status(404).json({ message: 'Vehicle not found' });

    const exitTime = new Date();
    const durationHours = (exitTime - log.entryDateTime) / (1000 * 60 * 60);
    const parking = await prisma.parking.findUnique({ where: { code: parkingCode } });
    const chargedAmount = Math.ceil(durationHours) * parking.feePerHour;

    const updatedLog = await prisma.vehicleLog.update({
      where: { id: log.id },
      data: { exitDateTime: exitTime, chargedAmount }
    });

    await prisma.parking.update({
      where: { code: parkingCode },
      data: { availableSpaces: { increment: 1 } }
    });

    res.json(updatedLog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', authenticate, async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const logs = await prisma.vehicleLog.findMany({
    skip: (page - 1) * limit,
    take: parseInt(limit),
    orderBy: { entryDateTime: 'desc' }
  });
  res.json(logs);
});

export default router;