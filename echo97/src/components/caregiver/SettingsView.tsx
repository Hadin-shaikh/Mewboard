import React, { useState, useEffect } from 'react';
import { usePatientProfile } from '../../hooks/usePatientProfile';
import { storage } from '../../utils/storage';

export const SettingsView: React.FC = () => {
    const { profile, updateProfile } = usePatientProfile();
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        biography: '',
        emergencyNumber: '',
    });
    const [appSettings, setAppSettings] = useState({
        photoRotationInterval: 30,
        flashcardFrequency: 30,
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        // Load current profile
        setFormData({
            name: profile.name,
            age: profile.age.toString(),
            biography: profile.biography,
            emergencyNumber: profile.emergencyNumber || '',
        });

        // Load app settings
        const settings = storage.getAppSettings();
        setAppSettings({
            photoRotationInterval: settings.photoRotationInterval || 30,
            flashcardFrequency: settings.flashcardFrequency || 30,
        });
    }, [profile]);

    const handleProfileChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setSaved(false);
    };

    const handleAppSettingChange = (field: string, value: number) => {
        setAppSettings(prev => ({ ...prev, [field]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        // Save patient profile
        const updatedProfile = {
            ...profile,
            name: formData.name,
            age: parseInt(formData.age) || profile.age,
            biography: formData.biography,
            emergencyNumber: formData.emergencyNumber,
        };
        updateProfile(updatedProfile);

        // Save app settings
        storage.setAppSettings(appSettings);

        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-2xl">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-echo-text">Settings</h2>
                <button
                    onClick={handleSave}
                    className="bg-echo-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-echo-primary/90 transition-colors"
                >
                    {saved ? '✓ Saved' : 'Save Changes'}
                </button>
            </div>

            {/* Patient Profile Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <h3 className="text-lg font-semibold text-echo-text mb-4">Patient Profile</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-echo-text mb-2">
                            Patient Name
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleProfileChange('name', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                            placeholder="Enter patient name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-echo-text mb-2">
                            Age
                        </label>
                        <input
                            type="number"
                            value={formData.age}
                            onChange={(e) => handleProfileChange('age', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                            placeholder="Enter age"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-echo-text mb-2">
                            Biography
                        </label>
                        <textarea
                            value={formData.biography}
                            onChange={(e) => handleProfileChange('biography', e.target.value)}
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent resize-none"
                            placeholder="Brief personal background for recognition"
                        />
                        <p className="text-sm text-echo-textMuted mt-1">
                            This helps with memory and recognition
                        </p>
                    </div>
                </div>
            </div>

            {/* Emergency Contact Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                <h3 className="text-lg font-semibold text-echo-text mb-4">Emergency Contact</h3>

                <div>
                    <label className="block text-sm font-medium text-echo-text mb-2">
                        Emergency Phone Number
                    </label>
                    <input
                        type="tel"
                        value={formData.emergencyNumber}
                        onChange={(e) => handleProfileChange('emergencyNumber', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                        placeholder="+1 (555) 000-0000"
                    />
                    <p className="text-sm text-echo-textMuted mt-1">
                        This number appears on the patient's emergency "Call for Help" button
                    </p>
                </div>
            </div>

            {/* App Settings Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-echo-text mb-4">App Settings</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-echo-text mb-2">
                            Photo Rotation Interval (seconds)
                        </label>
                        <input
                            type="number"
                            value={appSettings.photoRotationInterval}
                            onChange={(e) => handleAppSettingChange('photoRotationInterval', parseInt(e.target.value) || 30)}
                            min="10"
                            max="120"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                        />
                        <p className="text-sm text-echo-textMuted mt-1">
                            How long each family photo displays (30 seconds recommended for dementia care)
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-echo-text mb-2">
                            Flashcard Frequency (days)
                        </label>
                        <input
                            type="number"
                            value={appSettings.flashcardFrequency}
                            onChange={(e) => handleAppSettingChange('flashcardFrequency', parseInt(e.target.value) || 30)}
                            min="1"
                            max="90"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                        />
                        <p className="text-sm text-echo-textMuted mt-1">
                            How often family recognition flashcards appear (30 days recommended)
                        </p>
                    </div>
                </div>
            </div>

            {/* Save confirmation */}
            {saved && (
                <div className="fixed bottom-8 right-8 bg-echo-success text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
                    ✓ Settings saved successfully
                </div>
            )}
        </div>
    );
};
