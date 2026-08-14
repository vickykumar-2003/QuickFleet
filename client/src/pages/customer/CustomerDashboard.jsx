import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PackagePlus, Truck, Clock, CheckCircle } from 'lucide-react';
import api from '../../services/api';

const CustomerDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/my-orders');
                setOrders(res.data.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        }
        fetchOrders();
    }, []);

    const stats = {
        total: orders.length,
        inProgress: orders.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.deliveryStatus)).length,
        delivered: orders.filter(o => o.deliveryStatus === 'DELIVERED').length
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Customer Dashboard</h1>
                <Link to="/customer/create-order" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow flex items-center gap-2">
                    <PackagePlus className="w-5 h-5" /> New Delivery
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><PackagePlus /></div>
                    <div><p className="text-gray-500 text-sm">Total Orders</p><p className="text-2xl font-bold">{stats.total}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-lg"><Clock /></div>
                    <div><p className="text-gray-500 text-sm">In Progress</p><p className="text-2xl font-bold">{stats.inProgress}</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg"><CheckCircle /></div>
                    <div><p className="text-gray-500 text-sm">Delivered</p><p className="text-2xl font-bold">{stats.delivered}</p></div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">Recent Deliveries</h2>
                </div>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-6 text-center text-gray-500">Loading orders...</div>
                    ) : orders.length === 0 ? (
                        <div className="p-6 text-center text-gray-500">No orders found. Create your first delivery!</div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-sm">
                                    <th className="px-6 py-3 font-medium">Order ID</th>
                                    <th className="px-6 py-3 font-medium">Pickup</th>
                                    <th className="px-6 py-3 font-medium">Destination</th>
                                    <th className="px-6 py-3 font-medium">Status</th>
                                    <th className="px-6 py-3 font-medium text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {orders.map(order => (
                                    <tr key={order._id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 text-sm font-medium text-blue-600">{order.orderId}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-[150px]">{order.pickupAddress}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-[150px]">{order.deliveryAddress}</td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {order.deliveryStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-right">
                                            <Link to={`/track-order/${order._id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                                                Track Live
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};
export default CustomerDashboard;
