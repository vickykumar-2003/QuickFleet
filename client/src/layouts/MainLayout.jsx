import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Package, User, LogOut, Menu } from 'lucide-react';
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition duration-200 ease-in-out`}>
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
          {user?.role === 'customer' && (
            <Link to="/dashboard" className="block px-4 py-2 bg-blue-600 rounded-md">Customer Dashboard</Link>
          )}
          {user?.role === 'driver' && (
            <Link to="/driver/dashboard" className="block px-4 py-2 hover:bg-slate-800 rounded-md">Driver Dashboard</Link>
          )}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-slate-800 rounded-md">Analytics Dashboard</Link>
              <Link to="/admin/orders" className="block px-4 py-2 hover:bg-slate-800 rounded-md">Manage Orders</Link>
            </>
          )}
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
            <div className="flex items-center gap-2 text-sm text-gray-700 capitalize">
              <User className="h-5 w-5" />
              <span className="hidden sm:inline-block">{user?.name || 'User'}</span>
            </div>
            <button onClick={handleLogout} className="text-red-500 hover:bg-red-50 p-2 rounded-full">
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
