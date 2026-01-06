import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  User 
} from 'lucide-react';

const VendorSidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/vendor/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Products',
      path: '/vendor/products',
      icon: Package
    },
    {
      name: 'Orders',
      path: '/vendor/orders',
      icon: ShoppingCart
    },
    {
      name: 'Profile',
      path: '/vendor/profile',
      icon: User
    }
  ];

  return (
    <aside className="w-64 bg-green-900 text-white min-h-screen">
      <div className="p-6">
        <h2 className="text-xl font-bold">Vendor Panel</h2>
      </div>
      
      <nav className="mt-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-green-600 text-white'
                      : 'text-gray-300 hover:bg-green-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default VendorSidebar;