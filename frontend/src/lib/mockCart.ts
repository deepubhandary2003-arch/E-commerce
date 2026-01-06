import { CartItem, Product } from '@/types';

// Mock cart storage key
const CART_STORAGE_KEY = 'mock_cart_items';

// Mock cart service
export const mockCartService = {
  async getCartItems(): Promise<CartItem[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    return cartData ? JSON.parse(cartData) : [];
  },

  async addToCart(productId: string, quantity: number = 1): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const cartItems = await this.getCartItems();
    const existingItem = cartItems.find(item => item.productId === productId);
    
    if (existingItem) {
      // Update quantity if item already exists
      existingItem.quantity += quantity;
    } else {
      // Add new item to cart
      const mockProduct = this.getMockProduct(productId);
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random()}`,
        productId: productId,
        product: mockProduct,
        quantity: quantity,
        userId: 'current-user'
      };
      cartItems.push(newItem);
    }
    
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  },

  async updateCartItem(itemId: string, quantity: number): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const cartItems = await this.getCartItems();
    const itemIndex = cartItems.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
      if (quantity <= 0) {
        cartItems.splice(itemIndex, 1);
      } else {
        cartItems[itemIndex].quantity = quantity;
      }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }
  },

  async removeFromCart(itemId: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const cartItems = await this.getCartItems();
    const filteredItems = cartItems.filter(item => item.id !== itemId);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(filteredItems));
  },

  async clearCart(): Promise<void> {
    localStorage.removeItem(CART_STORAGE_KEY);
  },

  // Helper function to get mock product data
  getMockProduct(productId: string): Product {
    const mockProducts: { [key: string]: Product } = {
      '1': {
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
      '2': {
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
      '3': {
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
      '4': {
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
      '5': {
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
      '6': {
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
      '7': {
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
      '8': {
        id: '8',
        name: 'Webcam HD',
        description: '1080p HD webcam with auto-focus and noise reduction',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500',
        categoryId: '3',
        vendorId: '2',
        stock: 45,
        createdAt: new Date().toISOString()
      },
      '9': {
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
      '10': {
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
      '11': {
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
      '12': {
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
    };

    return mockProducts[productId] || {
      id: productId,
      name: 'Unknown Product',
      description: 'Product not found',
      price: 0,
      image: 'https://via.placeholder.com/500',
      categoryId: '1',
      vendorId: '1',
      stock: 0,
      createdAt: new Date().toISOString()
    };
  }
};