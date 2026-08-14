import { Link, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await login(email, password);
      if (data?.success) {
        if (data.data.role === 'admin') navigate('/admin/dashboard');
        else if (data.data.role === 'driver') navigate('/driver/dashboard');
        else navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  }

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
          
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Sign in to your account</h2>
          
          {error && <div className="mb-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm text-center">{error}</div>}

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="you@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="••••••••" />
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white rounded-lg px-4 py-3 font-semibold shadow-md hover:bg-blue-700 transition">
              Sign In
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account? <Link to="/register" className="text-blue-600 hover:underline font-medium">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
