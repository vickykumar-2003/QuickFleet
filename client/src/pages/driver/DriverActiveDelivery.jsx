import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { socket } from '../../services/socket';

const DriverActiveDelivery = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isTracking, setIsTracking] = useState(false);
    const watchId = useRef(null);

    useEffect(() => {
        socket.connect();
        socket.emit('join_room', `order_${id}`);

        fetchOrder();

        return () => {
            stopLiveLocation();
            socket.disconnect();
        };
    }, [id]);

    const fetchOrder = async () => {
        try {
            const res = await api.get(`/orders/${id}`);
            setOrder(res.data.data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const setStatus = async (newStatus) => {
        try {
            await api.patch(`/drivers/order/${id}/status`, { deliveryStatus: newStatus });
            fetchOrder();
            if (newStatus === 'DELIVERED') {
                stopLiveLocation();
                setTimeout(() => navigate('/driver/dashboard'), 1500);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const startLiveLocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            return;
        }
        setIsTracking(true);
        watchId.current = navigator.geolocation.watchPosition(
            (position) => {
                socket.emit('driver:location:update', {
                    orderId: id,
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
            },
            (error) => {
                console.error('Error getting location:', error);
            },
            { enableHighAccuracy: true, maximumAge: 0 }
        );
    };

    const stopLiveLocation = () => {
        if (watchId.current) {
            navigator.geolocation.clearWatch(watchId.current);
            watchId.current = null;
        }
        setIsTracking(false);
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading delivery details...</div>;
    if (!order) return <div className="p-8 text-center text-red-500">Delivery not found.</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Manage Delivery #{order.orderId}</h1>
                <span className="px-3 py-1 bg-slate-900 text-white rounded-full text-sm font-semibold">{order.deliveryStatus}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold mb-4">Operations</h3>

                    <div className="space-y-3">
                        {order.deliveryStatus === 'DRIVER_ASSIGNED' && (
                            <button onClick={() => setStatus('DRIVER_ACCEPTED')} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold shadow transition">
                                Accept Order
                            </button>
                        )}
                        {order.deliveryStatus === 'DRIVER_ACCEPTED' && (
                            <button onClick={() => setStatus('ON_THE_WAY')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow transition">
                                Im on my way to Pickup
                            </button>
                        )}
                        {order.deliveryStatus === 'ON_THE_WAY' && (
                            <button onClick={() => setStatus('PICKED_UP')} className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-bold shadow transition">
                                Mark as Picked Up
                            </button>
                        )}
                        {order.deliveryStatus === 'PICKED_UP' && (
                            <button onClick={() => setStatus('ARRIVED')} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-bold shadow transition">
                                Mark Customer Arrived
                            </button>
                        )}
                        {order.deliveryStatus === 'ARRIVED' && (
                            <button onClick={() => setStatus('DELIVERED')} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold shadow transition">
                                Mark as DELIVERED
                            </button>
                        )}

                        {['DELIVERED', 'CANCELLED'].includes(order.deliveryStatus) && (
                            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center font-medium text-gray-500">
                                This run is completed.
                            </div>
                        )}
                    </div>

                    {!['DELIVERED', 'CANCELLED', 'CREATED'].includes(order.deliveryStatus) && (
                        <div className="mt-8">
                            {!isTracking ? (
                                <button onClick={startLiveLocation} className="w-full bg-green-100 text-green-700 border border-green-200 hover:bg-green-200 py-3 rounded-lg font-bold shadow-sm transition flex items-center justify-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-600"></span> Start Live GPS Sharing
                                </button>
                            ) : (
                                <button onClick={stopLiveLocation} className="w-full bg-red-100 text-red-700 border border-red-200 hover:bg-red-200 py-3 rounded-lg font-bold shadow-sm transition flex items-center justify-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span> Stop Live GPS Sharing
                                </button>
                            )}
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Customer</p>
                        <p className="font-bold text-gray-900">{order.customerId.name}</p>
                        <p className="text-gray-500 text-sm">{order.customerId.phone}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Pickup</p>
                        <p className="font-bold text-gray-900">{order.pickupAddress}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Destination</p>
                        <p className="font-bold text-gray-900">{order.deliveryAddress}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Package</p>
                        <p className="font-bold text-gray-900">{order.packageDetails} — {order.priority}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default DriverActiveDelivery;
