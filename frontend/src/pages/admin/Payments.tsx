import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminPayments: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Payments Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Payment Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">Payment management interface will be implemented here</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPayments;