import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Truck, CheckCircle, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';

const DriverDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const dp = await api.get('/drivers/profile');
            setProfile(dp.data.data);
            if (dp.data.data) {
                const del = await api.get('/drivers/deliveries');
                setDeliveries(del.data.data);
            }
        } catch (error) {
            console.error(error);
        }
        setLoading(false);
    };

    const handleToggleStatus = async () => {
        if (!profile) return;
        const newStatus = profile.status === 'ONLINE' ? 'OFFLINE' : 'ONLINE';
        try {
            const res = await api.patch('/drivers/status', { status: newStatus });
            setProfile(res.data.data);
        } catch (error) {
            console.error("Failed to toggle status");
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading Driver Dashboard...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Driver Operations</h1>

                <div className="flex items-center bg-white border border-gray-200 rounded-lg p-2 shadow-sm">
                    <span className="text-sm font-medium mr-3 text-gray-700">Duty Status:</span>
                    <button
                        onClick={handleToggleStatus}
                        className={`px-4 py-1.5 rounded-md font-bold text-sm transition ${profile?.status === 'ONLINE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                    >
                        {profile?.status || 'OFFLINE'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Truck /></div>
                    <div><p className="text-gray-500 text-sm">Vehicle Rating</p><p className="text-2xl font-bold">⭐ {profile?.rating}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg"><CheckCircle /></div>
                    <div><p className="text-gray-500 text-sm">Completed</p><p className="text-2xl font-bold">{profile?.completedDeliveries}</p></div>
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">Assigned Deliveries</h2>
            {
                deliveries.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
                        <p className="text-gray-500">Wait for the dispatcher to assign a delivery.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {deliveries.map(d => (
                            <div key={d._id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full border border-blue-200">
                                        Order {d.orderId}
                                    </span>
                                    <span className="font-bold text-gray-700">{d.deliveryStatus}</span>
                                </div>

                                <p className="text-sm text-gray-500 mb-1">Pickup Location</p>
                                <p className="font-medium text-gray-900 mb-4">{d.pickupAddress}</p>

                                <p className="text-sm text-gray-500 mb-1">Dropoff Location</p>
                                <p className="font-medium text-gray-900 mb-6">{d.deliveryAddress}</p>

                                <div className="flex gap-4">
                                    <Link to={`/driver/deliveries/${d._id}`} className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-center py-2 rounded-lg font-medium shadow flex items-center justify-center gap-2 transition">
                                        <Navigation className="w-5 h-5" /> Manage Delivery
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            }
        </div >
    );
};
export default DriverDashboard;
