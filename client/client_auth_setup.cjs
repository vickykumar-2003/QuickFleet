const fs = require('fs');
const path = require('path');

const contextDir = path.join(__dirname, 'src', 'context');
if (!fs.existsSync(contextDir)) fs.mkdirSync(contextDir, { recursive: true });

const servicesDir = path.join(__dirname, 'src', 'services');
if (!fs.existsSync(servicesDir)) fs.mkdirSync(servicesDir, { recursive: true });

// 1. Api Service
const apiContent = `import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
}, (error) => Promise.reject(error));

export default api;
`;
fs.writeFileSync(path.join(servicesDir, 'api.js'), apiContent, 'utf8');

// 2. Client .env
fs.writeFileSync(path.join(__dirname, '.env'), 'VITE_API_URL=http://localhost:5000/api\n', 'utf8');

// 3. AuthContext
const authContextContent = `import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data.data);
        } catch (error) {
          console.error("Auth check failed:", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      localStorage.setItem('token', res.data.data.token);
      setUser(res.data.data);
      return res.data;
    }
  };

  const register = async (userData) => {
    const res = await api.post('/auth/register', userData);
    if (res.data.success) {
      localStorage.setItem('token', res.data.data.token);
      setUser(res.data.data);
      return res.data;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
`;
fs.writeFileSync(path.join(contextDir, 'AuthContext.jsx'), authContextContent, 'utf8');

// 4. ProtectedRoute
const protectedRouteContent = `import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'customer') return <Navigate to="/dashboard" replace />;
    if (user.role === 'driver') return <Navigate to="/driver/dashboard" replace />;
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
`;
const componentsDir = path.join(__dirname, 'src', 'components');
if (!fs.existsSync(componentsDir)) fs.mkdirSync(componentsDir, { recursive: true });
fs.writeFileSync(path.join(componentsDir, 'ProtectedRoute.jsx'), protectedRouteContent, 'utf8');

// 5. Update App.jsx
const appContent = `import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import PublicPage from './pages/PublicPage';
import DashboardPlaceholder from './pages/DashboardPlaceholder';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Customer Routes */}
          <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<DashboardPlaceholder role="Customer" />} />
            </Route>
          </Route>

          {/* Protected Driver Routes */}
          <Route element={<ProtectedRoute allowedRoles={['driver']} />}>
            <Route element={<MainLayout />}>
              <Route path="/driver/dashboard" element={<DashboardPlaceholder role="Driver" />} />
            </Route>
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<MainLayout />}>
              <Route path="/admin/dashboard" element={<DashboardPlaceholder role="Admin" />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
`;
fs.writeFileSync(path.join(__dirname, 'src', 'App.jsx'), appContent, 'utf8');

// 6. Update main layout to have real logout & user naming
const updateMainLayout = fs.readFileSync(path.join(__dirname, 'src', 'layouts', 'MainLayout.jsx'), 'utf8')
    .replace('import { useState } from \\'react\\';', 'import { useState, useContext } from \\'react\\';\\nimport { AuthContext } from \\'../ context / AuthContext\\';\\nimport { useNavigate } from \\'react - router - dom\\';')
    .replace('const [sidebarOpen, setSidebarOpen] = useState(false);', 'const [sidebarOpen, setSidebarOpen] = useState(false);\\n  const { user, logout } = useContext(AuthContext);\\n  const navigate = useNavigate();\\n  const handleLogout = () => { logout(); navigate(\\' / login\\'); };')
    .replace('<span className="hidden sm:inline-block">John Doe</span>', '<span className="hidden sm:inline-block capitalize">{user?.name || \\'User\\'}</span>')
    .replace('<button className="text-red-500 hover:bg-red-50 p-2 rounded-full">', '<button onClick={handleLogout} className="text-red-500 hover:bg-red-50 p-2 rounded-full">')
    // Dynamic sidebar links based on role
    .replace(/<nav className="mt-8 px-4 space-y-2">[\s\S]*?<\/nav>/, \`<nav className="mt-8 px-4 space-y-2">
          {user?.role === 'customer' && (
             <Link to="/dashboard" className="block px-4 py-2 bg-blue-600 rounded-md">Dashboard</Link>
          )}
          {user?.role === 'driver' && (
             <Link to="/driver/dashboard" className="block px-4 py-2 bg-blue-600 rounded-md">Driver Dashboard</Link>
          )}
          {user?.role === 'admin' && (
             <Link to="/admin/dashboard" className="block px-4 py-2 bg-blue-600 rounded-md">Admin Dashboard</Link>
          )}
        </nav>\`);

fs.writeFileSync(path.join(__dirname, 'src', 'layouts', 'MainLayout.jsx'), updateMainLayout, 'utf8');
console.log('Client auth updated');
