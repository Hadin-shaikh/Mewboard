import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showCaregiverLogin, setShowCaregiverLogin] = useState(false);
  const [caregiverPin, setCaregiverPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSetup, setIsSetup] = useState(false);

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

  useEffect(() => {
    // Check if PIN is already set
    const storedPin = storage.getCaregiverPin();
    setIsSetup(!storedPin);
  }, [showCaregiverLogin]);

  const handleCaregiverLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (caregiverPin.length !== 4) {
      setLoginError('PIN must be 4 digits');
      return;
    }

    if (isSetup) {
      // Set new PIN
      storage.setCaregiverPin(caregiverPin);
      navigate('/caregiver/tasks');
    } else {
      // Verify PIN
      const storedPin = storage.getCaregiverPin();
      if (caregiverPin === storedPin) {
        navigate('/caregiver/tasks');
      } else {
        setLoginError('Incorrect PIN');
        setCaregiverPin('');
      }
    }
  };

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
                className="w-full text-left py-3 px-4 rounded-lg hover:bg-gray-100 mb-2"
              >
                🧩 Family Memory Game
              </button>
              <button
                onClick={() => {
                  setShowCaregiverLogin(true);
                  setShowMenu(false);
                }}
                className="w-full text-left py-3 px-4 rounded-lg hover:bg-gray-100"
              >
                🔒 Caregiver Login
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

      {/* Caregiver Login Modal */}
      {showCaregiverLogin && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-echo-text">
                {isSetup ? 'Set Up Caregiver PIN' : 'Caregiver Login'}
              </h2>
              <button
                onClick={() => {
                  setShowCaregiverLogin(false);
                  setCaregiverPin('');
                  setLoginError('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-echo-text/70 mb-6">
              {isSetup
                ? 'Create a 4-digit PIN to access caregiver features'
                : 'Enter your 4-digit PIN to continue'}
            </p>

            <form onSubmit={handleCaregiverLogin}>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={caregiverPin}
                onChange={e => {
                  setCaregiverPin(e.target.value.replace(/\D/g, ''));
                  setLoginError('');
                }}
                placeholder="••••"
                className="w-full text-center text-4xl tracking-widest border-2 border-gray-200 rounded-xl py-4 mb-4 focus:border-echo-primary focus:outline-none"
                autoFocus
              />

              {loginError && (
                <p className="text-red-500 text-sm mb-4">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full bg-echo-primary text-white rounded-xl py-3 font-semibold hover:bg-echo-primary/90 active:scale-95 transition-all"
              >
                {isSetup ? 'Create PIN' : 'Login'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};