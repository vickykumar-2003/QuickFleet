import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Truck } from 'lucide-react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const ordRes = await api.get('/orders');
            setOrders(ordRes.data.data);

            const drvRes = await api.get('/admin/drivers');
            setDrivers(drvRes.data.data.filter(d => d.availability === 'ONLINE'));
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleAssign = async (orderId, driverUserId) => {
        if (!driverUserId) return;
        try {
            await api.patch(`/admin/assign/${orderId}`, { driverUserId });
            fetchData(); // Reload UI
        } catch (error) {
            alert(error.response?.data?.message || 'Assignment failed');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading Orders...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Manage Orders</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-sm">
                                <th className="px-6 py-3 font-medium">Order ID</th>
                                <th className="px-6 py-3 font-medium">Customer</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Driver</th>
                                <th className="px-6 py-3 font-medium text-right">Assign</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map(order => (
                                <tr key={order._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 text-sm font-medium text-blue-600">{order.orderId}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{order.customerId?.name}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {order.deliveryStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {order.driverId ? order.driverId.name : <span className="text-red-500 font-medium">Unassigned</span>}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-right">
                                        {order.deliveryStatus === 'CREATED' && !order.driverId && (
                                            <div className="flex items-center justify-end gap-2">
                                                <select id={`drv_${order._id}`} className="border border-gray-200 rounded px-2 py-1 outline-none">
                                                    <option value="">Select Driver</option>
                                                    {drivers.map(d => <option key={d.userId._id} value={d.userId._id}>{d.userId.name} ({d.vehicleType})</option>)}
                                                </select>
                                                <button onClick={() => {
                                                    const selected = document.getElementById(`drv_${order._id}`).value;
                                                    handleAssign(order._id, selected);
                                                }} className="bg-slate-900 text-white px-3 py-1 rounded text-xs font-bold hover:bg-slate-800">
                                                    Dispatch
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default AdminOrders;
