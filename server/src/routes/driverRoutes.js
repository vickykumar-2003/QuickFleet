import express from 'express';
import { getMyProfile, toggleStatus, getAssignedOrders, updateOrderStatus } from '../controllers/driverController.js';
import { protectRoute, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protectRoute);
router.use(restrictTo('driver'));

router.get('/profile', getMyProfile);
router.patch('/status', toggleStatus);
router.get('/deliveries', getAssignedOrders);
router.patch('/order/:orderId/status', updateOrderStatus);

export default router;
