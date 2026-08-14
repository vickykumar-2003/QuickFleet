import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderId: { type: String, unique: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    pickupAddress: { type: String, required: true },
    pickupLatitude: { type: Number },
    pickupLongitude: { type: Number },
    deliveryAddress: { type: String, required: true },
    deliveryLatitude: { type: Number },
    deliveryLongitude: { type: Number },
    packageDetails: { type: String, required: true },
    priority: { type: String, enum: ['Normal', 'Express'], default: 'Normal' },
    amount: { type: Number, default: 0 },
    paymentStatus: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
    deliveryStatus: {
        type: String,
        enum: ['CREATED', 'DRIVER_ASSIGNED', 'DRIVER_ACCEPTED', 'PICKED_UP', 'ON_THE_WAY', 'ARRIVED', 'DELIVERED', 'CANCELLED'],
        default: 'CREATED'
    },
}, { timestamps: true });

orderSchema.pre('save', async function (next) {
    if (this.isNew) {
        const count = await mongoose.model('Order').countDocuments();
        this.orderId = `QF${10000 + count + 1}`;
    }
    next();
});

export default mongoose.model('Order', orderSchema);
