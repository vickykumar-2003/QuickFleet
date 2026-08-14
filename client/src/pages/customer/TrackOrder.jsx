import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { socket } from '../../services/socket';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const truckIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/713/713311.png',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

const TrackOrder = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [liveLocation, setLiveLocation] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        socket.connect();
        socket.emit('join_room', `order_${id}`);

        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/${id}`);
                setOrder(res.data.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchOrder();

        socket.on('order:status_update', (data) => {
            setOrder(prev => ({ ...prev, deliveryStatus: data.deliveryStatus }));
        });

        socket.on('driver:location:update', (data) => {
            setLiveLocation({ lat: data.latitude, lng: data.longitude });
        });

        return () => {
            socket.off('order:status_update');
            socket.off('driver:location:update');
            socket.disconnect();
        };
    }, [id]);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading tracking data...</div>;
    if (!order) return <div className="p-8 text-center text-red-500">Order not found.</div>;

    const defaultCenter = liveLocation ? [liveLocation.lat, liveLocation.lng] : [28.6139, 77.2090];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-gray-900">Track Order #{order.orderId}</h1>
                    {liveLocation && <span className="flex items-center gap-2 text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded-md animate-pulse"><span className="w-2 h-2 rounded-full bg-green-600"></span> LIVE</span>}
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold border border-blue-200">{order.deliveryStatus}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-sm text-gray-500 font-medium mb-1">Pickup</h3>
                        <p className="text-gray-900 font-medium">{order.pickupAddress}</p>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-sm text-gray-500 font-medium mb-1">Destination</h3>
                        <p className="text-gray-900 font-medium">{order.deliveryAddress}</p>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-sm text-gray-500 font-medium mb-1">Driver Details</h3>
                        {order.driverId ? (
                            <div>
                                <p className="text-gray-900 font-medium">{order.driverId.name}</p>
                                <p className="text-gray-500 text-sm">{order.driverId.phone}</p>
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm italic">Waiting for driver assignment...</p>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden h-[400px]">
                    {order.deliveryStatus !== 'CREATED' && order.deliveryStatus !== 'CANCELLED' ? (
                        <MapContainer center={defaultCenter} zoom={14} scrollWheelZoom={true} className="h-full w-full">
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            {liveLocation && (
                                <Marker position={[liveLocation.lat, liveLocation.lng]} icon={truckIcon}>
                                    <Popup>Driver is here</Popup>
                                </Marker>
                            )}
                        </MapContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full bg-gray-50 text-gray-400">Map available once driver is assigned</div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default TrackOrder;
