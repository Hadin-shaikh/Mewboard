import React, { useState, useEffect } from 'react';
import { FamilyPhotoSection } from './FamilyPhotoSection';
import { GreetingCard } from './GreetingCard';
import { PatientInfoCard } from './PatientInfoCard';
import { TaskOverview } from './TaskOverview';
import { EmergencyButton } from './EmergencyButton';
import { FamilyFlashcards } from './FamilyFlashcards';
import { usePatientProfile } from '../../hooks/usePatientProfile';
import { useTasks } from '../../hooks/useTasks';
import { storage } from '../../utils/storage';
import { daysSince } from '../../utils/timeUtils';

export const PatientLanding: React.FC = () => {
  const { profile } = usePatientProfile();
  const { tasks, completeTask } = useTasks();
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    // Check if flashcards should auto-trigger
    const settings = storage.getAppSettings();
    const lastFlashcard = settings.lastFlashcardDate;

    if (!lastFlashcard || daysSince(lastFlashcard) >= settings.flashcardFrequency) {
      // Auto-trigger once per month - longer delay for orientation
      const timer = setTimeout(() => {
        setShowFlashcards(true);
      }, 15000); // 15 seconds after landing

      return () => clearTimeout(timer);
    }
  }, []);

  const handleFlashcardComplete = () => {
    const settings = storage.getAppSettings();
    settings.lastFlashcardDate = new Date().toISOString().split('T')[0];
    storage.setAppSettings(settings);
    setShowFlashcards(false);
  };

  return (
    <div className="min-h-screen bg-echo-warm">
      {/* Top bar - larger touch targets */}
      <div className="bg-white shadow-sm">
        <div className="flex items-center justify-between px-6 py-5">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex flex-col items-center gap-1 p-2 hover:bg-gray-100 rounded-lg transition-all min-w-touch min-h-touch"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-xs font-medium text-echo-text">Menu</span>
          </button>
          <h1 className="text-3xl font-bold text-echo-primary">ECHO</h1>
          <div className="w-16" /> {/* Spacer */}
        </div>
      </div>

      {/* Hamburger Menu */}
      {showMenu && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowMenu(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6">
              <h2 className="text-xl font-semibold text-echo-text mb-6">Menu</h2>
              <button
                onClick={() => {
                  setShowFlashcards(true);
                  setShowMenu(false);
                }}
                className="w-full text-left py-3 px-4 rounded-lg hover:bg-gray-100"
              >
                🧩 Family Memory Game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <FamilyPhotoSection />
      <GreetingCard name={profile.name} />
      <PatientInfoCard profile={profile} />
      <TaskOverview tasks={tasks} onComplete={completeTask} />
      <EmergencyButton phoneNumber={profile.emergencyNumber} />

      {/* Flashcards modal */}
      {showFlashcards && (
        <FamilyFlashcards
          onComplete={handleFlashcardComplete}
          onClose={() => setShowFlashcards(false)}
        />
      )}
    </div>
  );
};