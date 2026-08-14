import { Link } from 'react-router-dom';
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
