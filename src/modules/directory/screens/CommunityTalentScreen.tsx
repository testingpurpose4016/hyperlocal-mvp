import React from 'react';
import { Card, Button } from '../../../shared/components/ui';

const CommunityTalentScreen: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Community & Talent</h1>
      
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Find Local Talent</h2>
        <p className="mb-4">Discover skilled professionals and service providers in your community.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Sample talent cards - these would be populated with actual data */}
          <Card className="p-4">
            <h3 className="font-medium">John Doe</h3>
            <p className="text-sm text-muted-foreground">Plumber</p>
            <Button variant="secondary" size="sm" className="mt-2">Contact</Button>
          </Card>
          
          <Card className="p-4">
            <h3 className="font-medium">Jane Smith</h3>
            <p className="text-sm text-muted-foreground">Electrician</p>
            <Button variant="secondary" size="sm" className="mt-2">Contact</Button>
          </Card>
          
          <Card className="p-4">
            <h3 className="font-medium">Mike Johnson</h3>
            <p className="text-sm text-muted-foreground">Carpenter</p>
            <Button variant="secondary" size="sm" className="mt-2">Contact</Button>
          </Card>
        </div>
      </Card>
    </div>
  );
};

export { CommunityTalentScreen };