import React from 'react';
import { getGreeting } from '../../utils/timeUtils';

interface GreetingCardProps {
  name: string;
}

export const GreetingCard: React.FC<GreetingCardProps> = ({ name }) => {
  const greeting = getGreeting();

  return (
    <div className="px-6 py-6">
      {/* Warm background card provides grounding and focus */}
      <div className="bg-echo-warmCard rounded-2xl p-6 shadow-sm">
        <h2 className="text-4xl font-semibold text-echo-text leading-tight">
          {greeting}, {name}
        </h2>
        <p className="text-2xl text-echo-text/85 mt-3 font-normal">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
    </div>
  );
};