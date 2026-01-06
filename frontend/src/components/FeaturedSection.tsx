import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import ProductCard from './ProductCard';
import { Star, ArrowRight } from 'lucide-react';
import api from '@/lib/api';

const FeaturedSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products?featured=true&limit=4');
      setProducts(response.data);
    } catch (error) {
      // Fallback with mock data for demo
      setProducts([
        {
          id: '5',
          name: 'Gaming Keyboard',
          description: 'Mechanical RGB gaming keyboard with custom switches',
          price: 129.99,
          image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500',
          categoryId: '4',
          vendorId: '1',
          stock: 25,
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          name: 'Wireless Mouse',
          description: 'Precision wireless gaming mouse with RGB lighting',
          price: 69.99,
          image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
          categoryId: '4',
          vendorId: '2',
          stock: 60,
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          name: 'USB-C Hub',
          description: '7-in-1 USB-C hub with 4K HDMI and fast charging',
          price: 89.99,
          image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500',
          categoryId: '3',
          vendorId: '1',
          stock: 35,
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          name: 'Webcam HD',
          description: '1080p HD webcam with auto-focus and noise reduction',
          price: 59.99,
          image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500',
          categoryId: '3',
          vendorId: '2',
          stock: 45,
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-blue-50">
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
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center">
            <Star className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">⭐ Featured Products</h2>
              <p className="text-gray-600 mt-1">Hand-picked premium products</p>
            </div>
          </div>
          <Link to="/products?filter=featured">
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                ⭐ FEATURED
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;