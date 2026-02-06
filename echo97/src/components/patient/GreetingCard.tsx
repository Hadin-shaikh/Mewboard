import React from 'react';
import { getGreeting } from '../../utils/timeUtils';

interface GreetingCardProps {
  name: string;
}

export const GreetingCard: React.FC<GreetingCardProps> = ({ name }) => {
  const greeting = getGreeting();

  return (
    <div className="px-6 py-4">
      {/* Enhanced card with 3D depth and layered shadows */}
      <div className="bg-gradient-to-br from-white to-gray-50/50 rounded-3xl p-8 shadow-depth-lg border border-white/60 relative overflow-hidden">
        {/* Subtle background pattern for depth */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-echo-primary/20 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-gray-800 leading-tight mb-1">
            {greeting}, {name}
          </h2>
          <p className="text-xl text-gray-600 mt-2 font-medium">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </div>
  );
};