import React from 'react';
import { PatientProfile } from '../../types';

interface PatientInfoCardProps {
  profile: PatientProfile;
}

export const PatientInfoCard: React.FC<PatientInfoCardProps> = ({ profile }) => {
  return (
    <div className="mx-6 my-6">
      {/* Enhanced sage green card with 3D depth and layering */}
      <div className="relative bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50/80 rounded-3xl shadow-depth-xl p-8 border-2 border-emerald-100/80 overflow-hidden">
        {/* Decorative depth elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-200/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-green-200/15 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10">
          {/* Name and basic info */}
          <div className="mb-5">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-emerald-600">•</span>
              Name: {profile.name}
            </h3>
            <p className="text-lg text-gray-700 mb-2 pl-5">
              Age: {profile.age}
            </p>
            <p className="text-lg text-gray-700 pl-5">
              Family Members: {profile.familyMemberCount}
            </p>
          </div>

          {/* Biography with inner shadow for depth */}
          <div className="mt-5 pt-5 border-t-2 border-emerald-200/60 bg-white/30 backdrop-blur-sm rounded-2xl p-5 shadow-inset">
            <p className="text-base text-gray-700 leading-relaxed">
              {profile.biography}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};