import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const VendorOrders: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle>Orders for My Products</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">No orders received yet</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorOrders;