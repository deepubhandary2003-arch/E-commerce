import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { mockCartService } from '@/lib/mockCart';
import api from '@/lib/api';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isAuthenticated } = useAuth();

  const addToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking add to cart
    e.stopPropagation();

    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      // Try API first, fallback to mock
      try {
        await api.post('/cart', {
          productId: product.id,
          quantity: 1
        });
      } catch (apiError: any) {
        // If API fails, use mock cart service
        if (apiError.code === 'ERR_NETWORK' || apiError.message.includes('Network Error')) {
          await mockCartService.addToCart(product.id, 1);
        } else {
          throw apiError;
        }
      }
      
      alert('Product added to cart!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="block">
      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-square overflow-hidden rounded-t-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <CardHeader>
          <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
        </CardHeader>
        
        <CardContent>
          <p className="text-gray-600 text-sm line-clamp-3 mb-2">
            {product.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-green-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">
              Stock: {product.stock}
            </span>
          </div>
        </CardContent>
        
        <CardFooter>
          <Button
            onClick={addToCart}
            className="w-full"
            disabled={product.stock === 0}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;