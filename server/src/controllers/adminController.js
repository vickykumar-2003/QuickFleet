import Order from '../models/Order.js';
import User from '../models/User.js';
import Driver from '../models/Driver.js';

export const getDashboardStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const deliveredOrders = await Order.countDocuments({ deliveryStatus: 'DELIVERED' });
        const inProgressOrders = await Order.countDocuments({ deliveryStatus: { $nin: ['DELIVERED', 'CANCELLED', 'CREATED'] } });

        // Aggregate daily orders for Recharts
        const dailyData = await Order.aggregate([
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    orders: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } },
            { $limit: 7 }
        ]);

        const formattedDaily = dailyData.map(d => ({ date: d._id, orders: d.orders }));

        res.status(200).json({
            success: true,
            data: { totalOrders, deliveredOrders, inProgressOrders, dailyData: formattedDaily }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const getDrivers = async (req, res) => {
    try {
        const drivers = await Driver.find().populate('userId', 'name email phone').populate('activeDelivery');
        res.status(200).json({ success: true, data: drivers });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const assignDriver = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { driverUserId } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

        const driver = await Driver.findOne({ userId: driverUserId });
        if (!driver || driver.availability !== 'ONLINE') {
            return res.status(400).json({ success: false, message: 'Driver not available' });
        }

        order.driverId = driverUserId;
        order.deliveryStatus = 'DRIVER_ASSIGNED';
        await order.save();

        // Mark driver as busy and link active delivery
        driver.availability = 'BUSY';
        driver.activeDelivery = order._id;
        await driver.save();

        const { getIo } = await import('../sockets/socketHandler.js');
        const io = getIo();
        if (io) {
            io.to(`order_${order._id}`).emit('order:status_update', order);
            io.emit('driver:assigned', { orderId: order._id, driverId: driverUserId });
        }

        res.status(200).json({ success: true, data: order });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
