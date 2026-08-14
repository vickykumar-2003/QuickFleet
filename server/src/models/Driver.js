import mongoose from 'mongoose';

const driverSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    vehicleNumber: { type: String, default: 'PENDING' },
    vehicleType: { type: String, default: 'Bike' },
    licenseNumber: { type: String, default: 'PENDING' },
    status: { type: String, enum: ['ONLINE', 'OFFLINE'], default: 'OFFLINE' },
    availability: { type: String, enum: ['ONLINE', 'OFFLINE', 'BUSY'], default: 'ONLINE' },
    rating: { type: Number, default: 5.0 },
    completedDeliveries: { type: Number, default: 0 },
    activeDelivery: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    currentLocation: {
        latitude: { type: Number },
        longitude: { type: Number },
        accuracy: { type: Number },
        updatedAt: { type: Date }
    }
}, { timestamps: true });

export default mongoose.model('Driver', driverSchema);
