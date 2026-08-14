import express from 'express';
import { createOrder, getMyOrders, getOrderById, getAllOrders } from '../controllers/orderController.js';
import { protectRoute, restrictTo } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protectRoute);

router.post('/', restrictTo('customer'), createOrder);
router.get('/my-orders', restrictTo('customer'), getMyOrders);
router.get('/:id', getOrderById);

router.get('/', restrictTo('admin'), getAllOrders);

export default router;
