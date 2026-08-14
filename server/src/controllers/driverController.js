import Driver from '../models/Driver.js';
import Order from '../models/Order.js';
import { getIo } from '../sockets/socketHandler.js';

// Get or Create Driver Profile for the logged-in user
export const getMyProfile = async (req, res) => {
    try {
        let profile = await Driver.findOne({ userId: req.user._id }).populate('activeDelivery');
        if (!profile) {
            profile = await Driver.create({ userId: req.user._id });
        }
        res.status(200).json({ success: true, data: profile });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Toggle status (ONLINE / OFFLINE)
export const toggleStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const profile = await Driver.findOneAndUpdate(
            { userId: req.user._id },
            { status: status, availability: status === 'ONLINE' ? 'ONLINE' : 'OFFLINE' },
            { new: true, upsert: true }
        );
        res.status(200).json({ success: true, data: profile });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get pending assigned orders for driver
export const getAssignedOrders = async (req, res) => {
    try {
        // Orders assigned to this driver natively, or where driver is this driver 
        // and status is DRIVER_ASSIGNED or DRIVER_ACCEPTED.
        const orders = await Order.find({
            driverId: req.user._id,
            deliveryStatus: { $in: ['DRIVER_ASSIGNED', 'DRIVER_ACCEPTED', 'PICKED_UP', 'ON_THE_WAY', 'ARRIVED'] }
        }).sort('createdAt');
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update an order's status (Accept, Start, Pick up, etc)
export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { deliveryStatus } = req.body;

        const order = await Order.findOne({ _id: orderId, driverId: req.user._id });
        if (!order) return res.status(404).json({ success: false, message: 'Order not found or not assigned to you' });

        order.deliveryStatus = deliveryStatus;
        await order.save();

        // If order delivered, make driver available again
        if (deliveryStatus === 'DELIVERED' || deliveryStatus === 'CANCELLED') {
            await Driver.findOneAndUpdate({ userId: req.user._id }, { availability: 'ONLINE', activeDelivery: null });
        } else {
            await Driver.findOneAndUpdate({ userId: req.user._id }, { availability: 'BUSY', activeDelivery: order._id });
        }

        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
