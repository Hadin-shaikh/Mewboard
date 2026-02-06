import { useState, useEffect } from 'react';
import { PatientProfile } from '../types';
import { storage } from '../utils/storage';

const DEFAULT_PROFILE: PatientProfile = {
  name: 'Margaret',
  age: 72,
  familyMemberCount: 4,
  biography: 'Margaret loves gardening and spending time with her grandchildren. She worked as a librarian for 35 years.',
  emergencyNumber: '+1234567890',
};

export function usePatientProfile() {
  const [profile, setProfile] = useState<PatientProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const stored = storage.getPatientProfile();
    if (stored) {
      setProfile(stored);
    } else {
      storage.setPatientProfile(DEFAULT_PROFILE);
    }
  }, []);

  const updateProfile = (updates: Partial<PatientProfile>) => {
    const updated = { ...profile, ...updates };
    setProfile(updated);
    storage.setPatientProfile(updated);
  };

  return { profile, updateProfile };
}