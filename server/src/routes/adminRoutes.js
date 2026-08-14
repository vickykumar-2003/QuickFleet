import express from 'express';
import { getDashboardStats, getDrivers, assignDriver } from '../controllers/adminController.js';
import { protectRoute, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protectRoute);
router.use(restrictTo('admin'));

router.get('/analytics', getDashboardStats);
router.get('/drivers', getDrivers);
router.patch('/assign/:orderId', assignDriver);

export default router;
