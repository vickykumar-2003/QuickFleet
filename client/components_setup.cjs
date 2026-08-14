const fs = require('fs');
const path = require('path');

const mainLayout = `import { Outlet, Link } from 'react-router-dom';
import { Package, User, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <aside className={\`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform \${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition duration-200 ease-in-out\`}>
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="text-blue-500 h-6 w-6" />
            <span className="text-xl font-bold">QuickFleet</span>
          </div>
          <button className="lg:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            &times;
          </button>
        </div>
        
        <nav className="mt-8 px-4 space-y-2">
          <Link to="/dashboard" className="block px-4 py-2 bg-blue-600 rounded-md">
            Customer Dashboard
          </Link>
          <Link to="/driver/dashboard" className="block px-4 py-2 hover:bg-slate-800 rounded-md">
            Driver Dashboard
          </Link>
          <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-slate-800 rounded-md">
            Admin Dashboard
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 lg:px-8">
          <button className="lg:hidden text-gray-600" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <User className="h-5 w-5" />
              <span className="hidden sm:inline-block">John Doe</span>
            </div>
            <button className="text-red-500 hover:bg-red-50 p-2 rounded-full">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
`;

const publicPage = `import { Link } from 'react-router-dom';
import { Package, Truck, ShieldCheck, Map } from 'lucide-react';

const PublicPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2 text-xl font-extrabold text-slate-900 border-2 border-transparent hover:border-blue-600 hover:border-b-4 transition p-2 rounded-md">
           <Package className="text-blue-600 h-8 w-8" />
           QuickFleet
        </div>
        <div className="space-x-4 flex items-center">
          <Link to="/login" className="text-gray-600 font-medium hover:text-blue-600 transition">Log In</Link>
          <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium shadow-md shadow-blue-200 hover:bg-blue-700 hover:shadow-lg transition">Sign Up</Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 overflow-hidden relative">
        <div className="absolute top-0 w-full h-[500px] bg-gradient-to-b from-blue-50 to-transparent -z-10"></div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl">
          Real-Time Delivery Management <span className="text-blue-600">& Tracking Platform</span>
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-2xl">
          Connect customers, drivers, and dispatchers seamlessly in one unified platform.
        </p>
        
        <div className="mt-10 flex gap-4">
          <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-blue-300 hover:bg-blue-700 hover:-translate-y-1 transition duration-300">
            Get Started
          </Link>
          <Link to="/login" className="bg-white text-slate-900 border border-gray-200 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 hover:-translate-y-1 transition duration-300 shadow-sm">
            Access Dashboard
          </Link>
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
             <div className="bg-blue-100 p-4 rounded-xl mb-4 text-blue-600"><Map className="w-8 h-8"/></div>
             <h3 className="text-lg font-bold">Live GPS Tracking</h3>
             <p className="text-gray-500 text-sm mt-2">See your shipments move on a live map in real time.</p>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
             <div className="bg-emerald-100 p-4 rounded-xl mb-4 text-emerald-600"><Truck className="w-8 h-8"/></div>
             <h3 className="text-lg font-bold">Driver Efficiency</h3>
             <p className="text-gray-500 text-sm mt-2">Mobile app for drivers to accept jobs and navigate.</p>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
             <div className="bg-purple-100 p-4 rounded-xl mb-4 text-purple-600"><ShieldCheck className="w-8 h-8"/></div>
             <h3 className="text-lg font-bold">Secure Verification</h3>
             <p className="text-gray-500 text-sm mt-2">End-to-end event logging and authorization.</p>
           </div>
        </div>
      </main>
      
      <footer className="bg-slate-900 text-slate-400 p-6 text-center text-sm">
         &copy; 2026 QuickFleet Platform
      </footer>
    </div>
  );
};

export default PublicPage;
`;

const dashboardPlaceholder = `const DashboardPlaceholder = ({ role }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{role} Dashboard</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600">
          This is a placeholder for the {role} dashboard. The actual functionality and layout will be implemented in subsequent development phases.
        </p>
      </div>
    </div>
  );
};

export default DashboardPlaceholder;
`;

const loginPage = `import { Link, useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import React, { useState } from 'react';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('Customer');

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'Customer') navigate('/dashboard');
    else if (role === 'Driver') navigate('/driver/dashboard');
    else navigate('/admin/dashboard');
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
          
          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="you@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="••••••••" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Simulate Role (Temp)</label>
              <select className="w-full px-4 py-3 border border-gray-200 rounded-lg" value={role} onChange={e => setRole(e.target.value)}>
                <option value="Customer">Customer</option>
                <option value="Driver">Driver</option>
                <option value="Admin">Admin</option>
              </select>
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
`;

const registerPage = `import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';

const Register = () => {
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
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="you@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input type="tel" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="+1 (555) 000-0000" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" required className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition shadow-sm outline-none" placeholder="••••••••" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <div className="flex gap-4">
                 <label className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 flex-1 cursor-pointer hover:border-blue-300">
                   <input type="radio" name="role" value="customer" defaultChecked className="text-blue-600 focus:ring-blue-500 h-4 w-4" />
                   <span className="ml-2 text-sm font-medium text-gray-900">Customer</span>
                 </label>
                 <label className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 flex-1 cursor-pointer hover:border-blue-300">
                   <input type="radio" name="role" value="driver" className="text-blue-600 focus:ring-blue-500 h-4 w-4" />
                   <span className="ml-2 text-sm font-medium text-gray-900">Driver</span>
                 </label>
              </div>
            </div>

            <button type="button" className="w-full bg-blue-600 text-white rounded-lg px-4 py-3 font-semibold shadow-md hover:bg-blue-700 transition mt-6">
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
`;

fs.writeFileSync('src/layouts/MainLayout.jsx', mainLayout, 'utf8');
fs.writeFileSync('src/pages/PublicPage.jsx', publicPage, 'utf8');
fs.writeFileSync('src/pages/DashboardPlaceholder.jsx', dashboardPlaceholder, 'utf8');
fs.writeFileSync('src/pages/Login.jsx', loginPage, 'utf8');
fs.writeFileSync('src/pages/Register.jsx', registerPage, 'utf8');

console.log("React components created successfully.");
