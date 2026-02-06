import React, { useState, useEffect } from 'react';
import { FamilyMember } from '../../types';
import { storage } from '../../utils/storage';
import { shuffleArray } from '../../utils/shuffle';

interface FamilyFlashcardsProps {
  onComplete: () => void;
  onClose: () => void;
}

export const FamilyFlashcards: React.FC<FamilyFlashcardsProps> = ({
  onComplete,
  onClose,
}) => {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const members = storage.getFamilyMembers();
    if (members.length > 0) {
      setFamilyMembers(shuffleArray(members, Date.now()));
    }
  }, []);

  if (familyMembers.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full">
          <h3 className="text-xl font-semibold text-echo-text mb-4">
            No Family Members Added
          </h3>
          <p className="text-echo-text/70 mb-6">
            Ask your caregiver to add family members to use this feature.
          </p>
          <button
            onClick={onClose}
            className="w-full bg-echo-primary text-white rounded-xl py-3 font-medium"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const currentMember = familyMembers[currentIndex];
  const otherMembers = familyMembers.filter((_, i) => i !== currentIndex);
  const options = shuffleArray(
    [currentMember, ...otherMembers.slice(0, 2)],
    currentIndex
  );

  const handleAnswer = (name: string) => {
    setSelectedAnswer(name);
    setShowResult(true);

    setTimeout(() => {
      if (currentIndex < familyMembers.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        onComplete();
      }
    }, 1500);
  };

  const isCorrect = selectedAnswer === currentMember.name;

  return (
    <div className="fixed inset-0 bg-echo-warm flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-echo-text">
            Who is this?
          </h3>
          <button
            onClick={onClose}
            className="text-echo-text/50 hover:text-echo-text"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex gap-1">
            {familyMembers.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded ${
                  i <= currentIndex ? 'bg-echo-primary' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Photo */}
        <div className="mb-6">
          <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden bg-gray-100">
            {currentMember.photoUrl ? (
              <img
                src={currentMember.photoUrl}
                alt="Family member"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl text-echo-text/30">
                👤
              </div>
            )}
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {options.map(member => (
            <button
              key={member.id}
              onClick={() => !showResult && handleAnswer(member.name)}
              disabled={showResult}
              className={`w-full p-4 rounded-xl border-2 font-medium text-lg transition-all ${
                showResult && member.name === currentMember.name
                  ? 'bg-green-100 border-green-500 text-green-700'
                  : showResult && member.name === selectedAnswer
                  ? 'bg-red-100 border-red-500 text-red-700'
                  : 'border-gray-200 hover:border-echo-primary active:scale-95'
              }`}
            >
              {member.name}
            </button>
          ))}
        </div>

        {/* Result feedback */}
        {showResult && (
          <div className={`mt-4 p-4 rounded-xl text-center ${
            isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {isCorrect ? '✓ Correct!' : `That's ${currentMember.name}`}
          </div>
        )}
      </div>
    </div>
  );
};