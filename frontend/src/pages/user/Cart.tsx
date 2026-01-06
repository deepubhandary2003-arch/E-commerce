import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CartItemComponent from '@/components/cart/CartItem';
import Loader from '@/components/common/Loader';
import { useAuth } from '@/hooks/useAuth';
import { mockCartService } from '@/lib/mockCart';
import api from '@/lib/api';

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchCartItems();
  }, [isAuthenticated, navigate]);

  const fetchCartItems = async () => {
    try {
      // Try API first, fallback to mock
      try {
        const response = await api.get('/cart');
        setCartItems(response.data);
      } catch (apiError: any) {
        // If API fails, use mock cart service
        if (apiError.code === 'ERR_NETWORK' || apiError.message.includes('Network Error')) {
          const mockItems = await mockCartService.getCartItems();
          setCartItems(mockItems);
        } else {
          throw apiError;
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch cart items');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    try {
      // Try API first, fallback to mock
      try {
        await api.put(`/cart/${itemId}`, { quantity });
      } catch (apiError: any) {
        // If API fails, use mock cart service
        if (apiError.code === 'ERR_NETWORK' || apiError.message.includes('Network Error')) {
          await mockCartService.updateCartItem(itemId, quantity);
        } else {
          throw apiError;
        }
      }
      
      setCartItems(items =>
        items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        ).filter(item => item.quantity > 0)
      );
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to update quantity');
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      // Try API first, fallback to mock
      try {
        await api.delete(`/cart/${itemId}`);
      } catch (apiError: any) {
        // If API fails, use mock cart service
        if (apiError.code === 'ERR_NETWORK' || apiError.message.includes('Network Error')) {
          await mockCartService.removeFromCart(itemId);
        } else {
          throw apiError;
        }
      }
      
      setCartItems(items => items.filter(item => item.id !== itemId));
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to remove item');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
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
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <CartItemComponent
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <hr />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
                <Link to="/checkout" className="block">
                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;