import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import PublicPage from './pages/PublicPage';
import DashboardPlaceholder from './pages/DashboardPlaceholder';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CreateOrder from './pages/customer/CreateOrder';
import TrackOrder from './pages/customer/TrackOrder';
import DriverDashboard from './pages/driver/DriverDashboard';
import DriverActiveDelivery from './pages/driver/DriverActiveDelivery';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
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
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/customer/create-order" element={<CreateOrder />} />
              <Route path="/track-order/:id" element={<TrackOrder />} />
            </Route>
          </Route>

          {/* Protected Driver Routes */}
          <Route element={<ProtectedRoute allowedRoles={['driver']} />}>
            <Route element={<MainLayout />}>
              <Route path="/driver/dashboard" element={<DriverDashboard />} />
              <Route path="/driver/deliveries/:id" element={<DriverActiveDelivery />} />
            </Route>
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<MainLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
