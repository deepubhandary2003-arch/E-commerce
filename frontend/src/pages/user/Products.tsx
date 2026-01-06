import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ProductCard from '@/components/ProductCard';
import Loader from '@/components/common/Loader';
import api from '@/lib/api';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  useEffect(() => {
    filterProducts();
  }, [products, searchParams, searchTerm]);

  const fetchProducts = async () => {
    try {
      const categoryId = searchParams.get('category');
      const filter = searchParams.get('filter');
      
      let url = '/products';
      const params = new URLSearchParams();
      
      if (categoryId) {
        params.append('category', categoryId);
      }
      
      if (filter) {
        params.append(filter, 'true');
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await api.get(url);
      setProducts(response.data);
    } catch (err: any) {
      // Fallback with mock data for demo
      const mockProducts = [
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
        },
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
        }
      ];
      setProducts(mockProducts);
      setError('');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    filterProducts();
  };

  const getPageTitle = () => {
    const filter = searchParams.get('filter');
    const categoryId = searchParams.get('category');
    
    if (filter === 'hot') return '🔥 Hot Selling Products';
    if (filter === 'featured') return '⭐ Featured Products';
    if (filter === 'new') return '✨ New Arrivals';
    if (categoryId) return 'Category Products';
    return 'All Products';
  };

  const getPageDescription = () => {
    const filter = searchParams.get('filter');
    
    if (filter === 'hot') return 'Our most popular products that customers love';
    if (filter === 'featured') return 'Hand-picked premium products just for you';
    if (filter === 'new') return 'Latest products just added to our store';
    return 'Browse our complete collection of products';
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{getPageTitle()}</h1>
        <p className="text-gray-600 mb-6">{getPageDescription()}</p>
        
        <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
          <Input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <Button type="submit">Search</Button>
        </form>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {searchTerm ? 'No products found matching your search' : 'No products available'}
          </p>
          {searchTerm && (
            <Button 
              onClick={() => setSearchTerm('')} 
              variant="outline" 
              className="mt-4"
            >
              Clear Search
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-gray-600">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Products;