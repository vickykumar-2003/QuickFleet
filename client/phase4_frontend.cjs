const fs = require('fs');
const path = require('path');

const custDir = path.join(__dirname, 'src', 'pages', 'customer');
if (!fs.existsSync(custDir)) fs.mkdirSync(custDir, { recursive: true });

const custDashboard = `import { useState, useEffect } from 'react';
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
          <PackagePlus className="w-5 h-5"/> New Delivery
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><PackagePlus/></div>
          <div><p className="text-gray-500 text-sm">Total Orders</p><p className="text-2xl font-bold">{stats.total}</p></div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-lg"><Clock/></div>
          <div><p className="text-gray-500 text-sm">In Progress</p><p className="text-2xl font-bold">{stats.inProgress}</p></div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg"><CheckCircle/></div>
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
                      <Link to={\`/track-order/\${order._id}\`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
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
`;

const createOrder = `import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const CreateOrder = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pickupAddress: '',
    deliveryAddress: '',
    packageDetails: '',
    priority: 'Normal'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post('/orders', formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
    }
    setLoading(false);
  };

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Delivery</h1>
      
      {error && <div className="mb-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Address</label>
          <textarea required name="pickupAddress" value={formData.pickupAddress} onChange={handleChange} rows="2" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="123 Origin St..."></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
          <textarea required name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} rows="2" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="456 Destination Ave..."></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Package Details</label>
          <input required type="text" name="packageDetails" value={formData.packageDetails} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="e.g. 2kg Electronics box" />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none">
            <option value="Normal">Normal</option>
            <option value="Express">Express (Urgent)</option>
          </select>
        </div>
        
        <div className="pt-4 border-t border-gray-100 flex gap-4">
          <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 flex-1">Cancel</button>
          <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium shadow shadow-blue-200 hover:bg-blue-700 disabled:opacity-50 flex-1">
            {loading ? 'Creating...' : 'Confirm Delivery'}
          </button>
        </div>
      </form>
    </div>
  );
};
export default CreateOrder;
`;

const trackOrder = `import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';

const TrackOrder = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(\`/orders/\${id}\`);
        setOrder(res.data.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading tracking data...</div>;
  if (!order) return <div className="p-8 text-center text-red-500">Order not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-bold text-gray-900">Track Order #{order.orderId}</h1>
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
           {/* Placeholder Map - Live location will be added in Phase 9 */}
           <MapContainer center={[28.6139, 77.2090]} zoom={13} scrollWheelZoom={false} className="h-full w-full">
             <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
           </MapContainer>
        </div>
      </div>
    </div>
  );
};
export default TrackOrder;
`;

fs.writeFileSync(path.join(custDir, 'CustomerDashboard.jsx'), custDashboard, 'utf8');
fs.writeFileSync(path.join(custDir, 'CreateOrder.jsx'), createOrder, 'utf8');
fs.writeFileSync(path.join(custDir, 'TrackOrder.jsx'), trackOrder, 'utf8');

// Update App.jsx with new routes
let appJs = fs.readFileSync(path.join(__dirname, 'src', 'App.jsx'), 'utf8');
appJs = appJs.replace(
    'import DashboardPlaceholder from \\'./ pages / DashboardPlaceholder\\';',
    'import DashboardPlaceholder from \\'./ pages / DashboardPlaceholder\\';\nimport CustomerDashboard from \\'./ pages / customer / CustomerDashboard\\';\nimport CreateOrder from \\'./ pages / customer / CreateOrder\\';\nimport TrackOrder from \\'./ pages / customer / TrackOrder\\';'
);
appJs = appJs.replace(
    '<Route path="/dashboard" element={<DashboardPlaceholder role="Customer" />} />',
    '<Route path="/dashboard" element={<CustomerDashboard />} />\n              <Route path="/customer/create-order" element={<CreateOrder />} />\n              <Route path="/track-order/:id" element={<TrackOrder />} />'
);

fs.writeFileSync(path.join(__dirname, 'src', 'App.jsx'), appJs, 'utf8');

console.log('Frontend Customer Pages created');
