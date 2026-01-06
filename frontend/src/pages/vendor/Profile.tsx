import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';

const VendorProfile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Vendor Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <Input value={user?.name || ''} readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input value={user?.email || ''} readOnly />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Role</label>
            <Input value={user?.role || ''} readOnly />
          </div>
          <Button>Edit Profile</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorProfile;