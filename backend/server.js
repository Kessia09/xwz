import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { swaggerUi, swaggerSpec } from './swagger.js';

import authRoutes from './routes/auth.js';
import parkingRoutes from './routes/parking.js';
import vehicleRoutes from './routes/vehicle.js';
import reportRoutes from './routes/report.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/parking', parkingRoutes);
app.use('/api/vehicle', vehicleRoutes);
app.use('/api/reports', reportRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.send('XWZ Parking Management System API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
});