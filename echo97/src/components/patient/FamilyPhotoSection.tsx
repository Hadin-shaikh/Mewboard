import React, { useState, useEffect } from 'react';
import { storage } from '../../utils/storage';

interface FamilyPhotoSectionProps {
  rotationInterval?: number; // seconds
}

export const FamilyPhotoSection: React.FC<FamilyPhotoSectionProps> = ({
  rotationInterval = 30, // Increased from 15s to 30s for recognition time
}) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    // Load uploaded photos or use default
    const uploaded = storage.getUploadedImages();
    setPhotos(uploaded.length > 0 ? uploaded : ['/default-family.svg']);
  }, []);

  useEffect(() => {
    if (photos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentPhotoIndex(prev => (prev + 1) % photos.length);
    }, rotationInterval * 1000);

    return () => clearInterval(interval);
  }, [photos, rotationInterval]);

  return (
    <div className="relative w-full h-64 overflow-hidden">
      {/* Photo with gradient fade */}
      <div className="relative w-full h-full">
        <img
          src={photos[currentPhotoIndex]}
          alt="Family"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-echo-warm" />
      </div>

      {/* Photo indicators - larger for visibility */}
      {photos.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {photos.map((_, index) => (
            <div
              key={index}
              className={`h-3 rounded-full transition-all duration-300 ${index === currentPhotoIndex
                ? 'bg-white w-8'
                : 'bg-white/50 w-3'
                }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};