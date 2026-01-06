import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Loader from '@/components/common/Loader';

// User Pages
import Home from '@/pages/user/Home';
import Login from '@/pages/user/Login';
import Register from '@/pages/user/Register';
import Categories from '@/pages/user/Categories';
import Products from '@/pages/user/Products';
import ProductDetails from '@/pages/user/ProductDetails';
import Cart from '@/pages/user/Cart';
import Orders from '@/pages/user/Orders';
import Checkout from '@/pages/user/Checkout';

// Admin Pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminLayout from '@/pages/admin/AdminLayout';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminCategories from '@/pages/admin/Categories';
import AdminProducts from '@/pages/admin/Products';
import AdminOrders from '@/pages/admin/Orders';
import AdminPayments from '@/pages/admin/Payments';

// Vendor Pages
import VendorLogin from '@/pages/vendor/VendorLogin';
import VendorLayout from '@/pages/vendor/VendorLayout';
import VendorDashboard from '@/pages/vendor/Dashboard';
import VendorProducts from '@/pages/vendor/Products';
import VendorOrders from '@/pages/vendor/Orders';
import VendorProfile from '@/pages/vendor/Profile';

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="categories" element={<AdminCategories />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="payments" element={<AdminPayments />} />
            </Routes>
          </AdminLayout>
        } />

        {/* Vendor Routes */}
        <Route path="/vendor/login" element={<VendorLogin />} />
        <Route path="/vendor/*" element={
          <VendorLayout>
            <Routes>
              <Route path="dashboard" element={<VendorDashboard />} />
              <Route path="products" element={<VendorProducts />} />
              <Route path="orders" element={<VendorOrders />} />
              <Route path="profile" element={<VendorProfile />} />
            </Routes>
          </VendorLayout>
        } />

        {/* User Routes */}
        <Route path="/*" element={
          <>
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;