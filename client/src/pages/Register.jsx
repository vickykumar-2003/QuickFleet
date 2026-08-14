import { Link, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', role: 'customer'
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await register(formData);
      if (data?.success) {
        if (data.data.role === 'driver') navigate('/driver/dashboard');
        else navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8">
          <div className="flex justify-center mb-8">
             <div className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
               <Package className="text-blue-600 h-8 w-8" />
               QuickFleet
             </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Create an account</h2>

          {error && <div className="mb-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm text-center">{error}</div>}
          
          <form className="space-y-4" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" name="name" onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" name="email" onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="you@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input type="tel" name="phone" onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="+1 (555) 000-0000" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" name="password" onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="••••••••" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <div className="flex gap-4">
                 <label className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 flex-1 cursor-pointer hover:border-blue-300">
                   <input type="radio" name="role" value="customer" checked={formData.role === 'customer'} onChange={handleChange} className="text-blue-600 focus:ring-blue-500 h-4 w-4" />
                   <span className="ml-2 text-sm font-medium text-gray-900">Customer</span>
                 </label>
                 <label className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 flex-1 cursor-pointer hover:border-blue-300">
                   <input type="radio" name="role" value="driver" checked={formData.role === 'driver'} onChange={handleChange} className="text-blue-600 focus:ring-blue-500 h-4 w-4" />
                   <span className="ml-2 text-sm font-medium text-gray-900">Driver</span>
                 </label>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white rounded-lg px-4 py-3 font-semibold shadow-md hover:bg-blue-700 transition mt-6">
              Create Account
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
