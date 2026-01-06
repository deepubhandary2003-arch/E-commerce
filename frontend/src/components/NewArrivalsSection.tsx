import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import api from '@/lib/api';

const NewArrivalsSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  const fetchNewArrivals = async () => {
    try {
      const response = await api.get('/products?new=true&limit=4');
      setProducts(response.data);
    } catch (error) {
      // Fallback with mock data for demo
      setProducts([
        {
          id: '9',
          name: 'Tablet Pro',
          description: '12.9-inch tablet with M2 chip and Apple Pencil support',
          price: 799.99,
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
          categoryId: '5',
          vendorId: '1',
          stock: 20,
          createdAt: new Date().toISOString()
        },
        {
          id: '10',
          name: 'Fitness Tracker',
          description: 'Advanced fitness tracker with heart rate monitoring',
          price: 149.99,
          image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
          categoryId: '2',
          vendorId: '2',
          stock: 55,
          createdAt: new Date().toISOString()
        },
        {
          id: '11',
          name: 'Wireless Charger',
          description: '15W fast wireless charging pad with LED indicator',
          price: 39.99,
          image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500',
          categoryId: '3',
          vendorId: '1',
          stock: 80,
          createdAt: new Date().toISOString()
        },
        {
          id: '12',
          name: 'Smart Home Hub',
          description: 'Voice-controlled smart home hub with Alexa built-in',
          price: 119.99,
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
          categoryId: '6',
          vendorId: '2',
          stock: 30,
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-green-50">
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
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center">
            <Sparkles className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">✨ New Arrivals</h2>
              <p className="text-gray-600 mt-1">Latest products just added to our store</p>
            </div>
          </div>
          <Link to="/products?filter=new">
            <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                ✨ NEW
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivalsSection;