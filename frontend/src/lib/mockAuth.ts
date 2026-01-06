import { User, LoginCredentials, RegisterData } from '@/types';

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    email: 'user@example.com',
    name: 'John Doe',
    role: 'user',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    email: 'vendor@example.com',
    name: 'Vendor User',
    role: 'vendor',
    createdAt: new Date().toISOString()
  }
];

// Mock authentication service
export const mockAuthService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find user by email
    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // For demo purposes, accept any password
    // In real app, you'd verify the password hash
    if (credentials.password.length < 3) {
      throw new Error('Invalid password');
    }
    
    const token = `mock-token-${user.id}-${Date.now()}`;
    
    return { user, token };
  },

  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    
    // Create new user
    const newUser: User = {
      id: `${mockUsers.length + 1}`,
      email: data.email,
      name: data.name,
      role: data.role || 'user',
      createdAt: new Date().toISOString()
    };
    
    mockUsers.push(newUser);
    
    const token = `mock-token-${newUser.id}-${Date.now()}`;
    
    return { user: newUser, token };
  },

  async adminLogin(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const result = await this.login(credentials);
    
    if (result.user.role !== 'admin') {
      throw new Error('Access denied. Admin role required.');
    }
    
    return result;
  },

  async vendorLogin(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const result = await this.login(credentials);
    
    if (result.user.role !== 'vendor') {
      throw new Error('Access denied. Vendor role required.');
    }
    
    return result;
  },

  logout(): void {
    // Mock logout - just clear storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken(): string | null {
    return localStorage.getItem('token');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
};

// Demo credentials for easy testing
export const demoCredentials = {
  user: { email: 'user@example.com', password: 'password' },
  admin: { email: 'admin@example.com', password: 'password' },
  vendor: { email: 'vendor@example.com', password: 'password' }
};