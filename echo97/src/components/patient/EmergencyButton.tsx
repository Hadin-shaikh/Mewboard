import React from 'react';

interface EmergencyButtonProps {
  phoneNumber: string;
}

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({ phoneNumber }) => {
  const handleEmergencyCall = () => {
    // Use native phone intent
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="mx-6 my-6">
      <button
        onClick={handleEmergencyCall}
        className="w-full bg-echo-emergency text-white rounded-3xl py-8 px-8 shadow-lg 
                   hover:bg-red-600 transition-all duration-300
                   animate-pulse-gentle relative overflow-hidden"
        style={{
          animation: 'pulse-glow 3s ease-in-out infinite',
        }}
      >
        <div className="flex items-center justify-center gap-4">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="text-3xl font-semibold">Call for Help</span>
        </div>
        <p className="text-base mt-2 opacity-95 font-medium">Always available</p>
      </button>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 15px -3px rgba(231, 76, 60, 0.3); }
          50% { box-shadow: 0 10px 15px -3px rgba(231, 76, 60, 0.5); }
        }
      `}</style>
    </div>
  );
};