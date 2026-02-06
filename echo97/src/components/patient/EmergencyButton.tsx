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
    <div className="mx-6 my-8 mb-12">
      <button
        onClick={handleEmergencyCall}
        className="w-full bg-gradient-to-br from-red-400 via-red-500 to-red-600 text-white rounded-3xl py-7 px-8 shadow-depth-xl border-2 border-red-300/50
                   hover:shadow-depth-xl hover:scale-[1.02] transition-all duration-300 active:scale-[0.98] active:shadow-depth-lg relative overflow-hidden"
      >
        {/* Shine effect for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="relative z-10 flex items-center justify-center gap-4">
          <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center shadow-depth-sm">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-wide drop-shadow-md">Emergency Call</span>
        </div>
      </button>
    </div>
  );
};