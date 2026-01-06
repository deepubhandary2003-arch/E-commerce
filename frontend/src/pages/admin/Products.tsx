import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminProducts: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Products Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">Product management interface will be implemented here</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProducts;