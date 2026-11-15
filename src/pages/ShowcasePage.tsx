import React from 'react';
import { PerspectiveStack } from '../components/showcase/PerspectiveStack';

export const ShowcasePage: React.FC = () => {
  return (
    <div className="w-full bg-white min-h-screen">
      {/* Infinite Collage Gallery Showcase & Complete Archive */}
      <PerspectiveStack />
    </div>
  );
};
