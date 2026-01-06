# E-Commerce Frontend

A modern React-based e-commerce frontend application with separate dashboards for users, admins, and vendors.

## Features

### User Features
- User registration and authentication
- Browse products and categories
- Shopping cart functionality
- Order placement and tracking
- Responsive design

### Admin Dashboard
- Admin authentication
- Category management (CRUD operations)
- Product management
- Order management
- Payment tracking
- Dashboard with statistics

### Vendor Dashboard
- Vendor authentication
- Product management for vendors
- Order tracking for vendor products
- Vendor profile management
- Sales dashboard

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Lucide React** for icons
- **shadcn/ui** components

## Project Structure

```
src/
├── components/
│   ├── common/          # Shared components (Navbar, Footer, Loader)
│   ├── admin/           # Admin-specific components
│   ├── vendor/          # Vendor-specific components
│   ├── ui/              # shadcn/ui components
│   ├── product/         # Product-related components
│   ├── category/        # Category-related components
│   └── cart/            # Cart-related components
├── pages/
│   ├── user/            # User-facing pages
│   ├── admin/           # Admin dashboard pages
│   └── vendor/          # Vendor dashboard pages
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and API setup
├── types/               # TypeScript type definitions
└── routes/              # Route configurations
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update environment variables:
```env
VITE_API_URL=http://localhost:3000/api
```

4. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Authentication

The application supports three types of users:

1. **Regular Users** - Can browse and purchase products
2. **Admins** - Can manage categories, products, orders, and payments
3. **Vendors** - Can manage their own products and view orders

### Login Routes
- User login: `/login`
- Admin login: `/admin/login`
- Vendor login: `/vendor/login`

## API Integration

The frontend expects a REST API with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/vendor/login` - Vendor login

### Products & Categories
- `GET /api/categories` - Get all categories
- `GET /api/products` - Get all products
- `GET /api/products?category=:id` - Get products by category

### Cart & Orders
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders

### Admin Endpoints
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/categories` - Get categories (admin)
- `POST /api/admin/categories` - Create category
- `PUT /api/admin/categories/:id` - Update category
- `DELETE /api/admin/categories/:id` - Delete category

## Styling

The application uses Tailwind CSS with a custom design system. The color scheme includes:

- **Primary**: Blue tones for main actions
- **Admin**: Blue theme for admin dashboard
- **Vendor**: Green theme for vendor dashboard
- **Success**: Green for positive actions
- **Error**: Red for error states
- **Warning**: Yellow for warnings

## Components

### UI Components (shadcn/ui)
- Button - Customizable button component
- Input - Form input component
- Card - Container component for content
- Dialog - Modal component

### Custom Components
- ProductCard - Display product information
- CartItem - Cart item with quantity controls
- CategoryCard - Category display component
- Navbar - Main navigation
- Footer - Site footer
- Loader - Loading spinner

## State Management

The application uses React Context for authentication state management:

- `AuthProvider` - Manages user authentication state
- `useAuth` - Hook to access authentication context

## Routing

The application uses React Router with protected routes:

- Public routes: Home, Login, Register, Products, Categories
- Protected routes: Cart, Orders, Checkout (require authentication)
- Admin routes: Require admin role
- Vendor routes: Require vendor role

## Development Guidelines

1. **TypeScript**: All components should be properly typed
2. **Components**: Keep components small and focused
3. **Hooks**: Use custom hooks for reusable logic
4. **Styling**: Use Tailwind CSS classes consistently
5. **API**: Handle loading and error states properly
6. **Accessibility**: Ensure components are accessible

## Deployment

1. Build the application:
```bash
npm run build
```

2. The `dist` folder contains the production build
3. Deploy to your preferred hosting service (Vercel, Netlify, etc.)

## Environment Variables

- `VITE_API_URL` - Backend API base URL

## Contributing

1. Follow the existing code style
2. Add TypeScript types for new components
3. Test components thoroughly
4. Update documentation as needed

## License

This project is licensed under the MIT License.