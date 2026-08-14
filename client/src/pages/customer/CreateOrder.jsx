import { useState } from 'react';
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

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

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
