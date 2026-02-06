import React from 'react';
import { PatientProfile } from '../../types';

interface PatientInfoCardProps {
  profile: PatientProfile;
}

export const PatientInfoCard: React.FC<PatientInfoCardProps> = ({ profile }) => {
  return (
    <div className="mx-6 my-6">
      {/* Main identity card */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-start gap-5">
          {/* Larger avatar for recognition */}
          <div className="w-20 h-20 rounded-full bg-echo-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-bold text-echo-primary">
              {profile.name[0]}
            </span>
          </div>
          <div className="flex-1">
            {/* Explicit self-recognition label */}
            <p className="text-sm font-medium text-echo-primary uppercase tracking-wide mb-1">
              This is you
            </p>
            <h3 className="text-2xl font-semibold text-echo-text mb-2">
              {profile.name}
            </h3>
            <div className="flex gap-4 text-base text-echo-textMuted font-medium">
              <span>Age {profile.age}</span>
              <span>•</span>
              <span>{profile.familyMemberCount} family members</span>
            </div>
          </div>
        </div>
      </div>

      {/* Biography in separate card to reduce cognitive load */}
      <div className="bg-echo-warmCard rounded-2xl p-6 mt-4">
        <p className="text-base text-echo-text/80 leading-relaxed">
          {profile.biography}
        </p>
      </div>
    </div>
  );
};