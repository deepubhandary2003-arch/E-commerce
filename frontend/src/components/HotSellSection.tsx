import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import { Flame, ArrowRight } from 'lucide-react';
import api from '@/lib/api';

const HotSellSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotSellProducts();
  }, []);

  const fetchHotSellProducts = async () => {
    try {
      const response = await api.get('/products?hot=true&limit=4');
      setProducts(response.data);
    } catch (error) {
      // Fallback with mock data for demo
      setProducts([
        {
          id: '1',
          name: 'Wireless Headphones',
          description: 'Premium quality wireless headphones with noise cancellation',
          price: 99.99,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          categoryId: '1',
          vendorId: '1',
          stock: 50,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Smart Watch',
          description: 'Advanced fitness tracking smartwatch',
          price: 199.99,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
          categoryId: '2',
          vendorId: '1',
          stock: 30,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          name: 'Laptop Stand',
          description: 'Ergonomic aluminum laptop stand',
          price: 49.99,
          image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
          categoryId: '3',
          vendorId: '2',
          stock: 75,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          name: 'Bluetooth Speaker',
          description: 'Portable waterproof bluetooth speaker',
          price: 79.99,
          image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
          categoryId: '1',
          vendorId: '2',
          stock: 40,
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-300 h-80 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center">
            <Flame className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">🔥 Hot Selling</h2>
              <p className="text-gray-600 mt-1">Most popular products right now</p>
            </div>
          </div>
          <Link to="/products?filter=hot">
            <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                🔥 HOT
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotSellSection;