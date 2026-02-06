import React, { useState } from 'react';
import { storage } from '../../utils/storage';

interface CaregiverLoginProps {
  onLogin: () => void;
}

export const CaregiverLogin: React.FC<CaregiverLoginProps> = ({ onLogin }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isSetup, setIsSetup] = useState(false);

  React.useEffect(() => {
    const storedPin = storage.getCaregiverPin();
    setIsSetup(!storedPin);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pin.length !== 4) {
      setError('PIN must be 4 digits');
      return;
    }

    if (isSetup) {
      // Set new PIN
      storage.setCaregiverPin(pin);
      onLogin();
    } else {
      // Verify PIN
      const storedPin = storage.getCaregiverPin();
      if (pin === storedPin) {
        onLogin();
      } else {
        setError('Incorrect PIN');
        setPin('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-echo-warm flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
        <h2 className="text-2xl font-bold text-echo-text mb-2">
          {isSetup ? 'Set Up Caregiver PIN' : 'Caregiver Login'}
        </h2>
        <p className="text-echo-text/70 mb-6">
          {isSetup
            ? 'Create a 4-digit PIN to access caregiver features'
            : 'Enter your 4-digit PIN to continue'}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={e => {
              setPin(e.target.value.replace(/\D/g, ''));
              setError('');
            }}
            placeholder="••••"
            className="w-full text-center text-4xl tracking-widest border-2 border-gray-200 rounded-xl py-4 mb-4 focus:border-echo-primary focus:outline-none"
          />

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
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
  );
};