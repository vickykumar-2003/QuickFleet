import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
    try {
        const { pickupAddress, deliveryAddress, packageDetails, priority } = req.body;
        const order = await Order.create({
            customerId: req.user._id,
            pickupAddress,
            deliveryAddress,
            packageDetails,
            priority
        });
        res.status(201).json({ success: true, message: 'Order created successfully', data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ customerId: req.user._id }).sort('-createdAt');
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('driverId', 'name phone')
            .populate('customerId', 'name phone email');

        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('customerId', 'name')
            .populate('driverId', 'name')
            .sort('-createdAt');
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
