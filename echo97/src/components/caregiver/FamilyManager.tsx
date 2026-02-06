import React, { useState, useEffect } from 'react';
import { storage } from '../../utils/storage';
import { FamilyMember } from '../../types';

export const FamilyManager: React.FC = () => {
    const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        relationship: '',
        role: 'patient' as 'caregiver' | 'patient',
    });
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    useEffect(() => {
        loadFamilyMembers();
    }, []);

    const loadFamilyMembers = () => {
        const members = storage.getFamilyMembers();
        setFamilyMembers(members);
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Convert to base64 for local storage
        const reader = new FileReader();
        reader.onloadend = () => {
            setPhotoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleSave = () => {
        if (!formData.name || !formData.relationship) {
            alert('Please fill in name and relationship');
            return;
        }

        const member: FamilyMember = {
            id: editingId || Date.now().toString(),
            name: formData.name,
            relationship: formData.relationship,
            role: formData.role,
            photoUrl: photoPreview || undefined,
        };

        let updatedMembers: FamilyMember[];
        if (editingId) {
            // Update existing
            updatedMembers = familyMembers.map(m => m.id === editingId ? member : m);
        } else {
            // Add new
            updatedMembers = [...familyMembers, member];
        }

        storage.setFamilyMembers(updatedMembers);

        // Also update uploaded images for photo rotation
        const images = updatedMembers
            .filter(m => m.photoUrl)
            .map(m => m.photoUrl!);
        storage.setUploadedImages(images);

        // Update profile family member count
        const profile = storage.getPatientProfile();
        if (profile) {
            profile.familyMemberCount = updatedMembers.length;
            storage.setPatientProfile(profile);
        }

        // Reset form
        setFormData({ name: '', relationship: '', role: 'patient' });
        setPhotoPreview(null);
        setIsAdding(false);
        setEditingId(null);
        loadFamilyMembers();
    };

    const handleEdit = (member: FamilyMember) => {
        setFormData({
            name: member.name,
            relationship: member.relationship,
            role: member.role || 'patient',
        });
        setPhotoPreview(member.photoUrl || null);
        setEditingId(member.id);
        setIsAdding(true);
    };

    const handleDelete = (id: string) => {
        if (!confirm('Remove this family member?')) return;

        const updatedMembers = familyMembers.filter(m => m.id !== id);
        storage.setFamilyMembers(updatedMembers);

        // Update uploaded images
        const images = updatedMembers
            .filter(m => m.photoUrl)
            .map(m => m.photoUrl!);
        storage.setUploadedImages(images);

        // Update profile count
        const profile = storage.getPatientProfile();
        if (profile) {
            profile.familyMemberCount = updatedMembers.length;
            storage.setPatientProfile(profile);
        }

        loadFamilyMembers();
    };

    const handleCancel = () => {
        setFormData({ name: '', relationship: '', role: 'patient' });
        setPhotoPreview(null);
        setIsAdding(false);
        setEditingId(null);
    };

    return (
        <div className="max-w-3xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-semibold text-echo-text">Family Members</h2>
                    <p className="text-sm text-echo-textMuted mt-1">
                        Manage family member photos and recognition flashcards
                    </p>
                </div>
                {!isAdding && (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="bg-echo-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-echo-primary/90 transition-colors"
                    >
                        + Add Family Member
                    </button>
                )}
            </div>

            {/* Add/Edit Form */}
            {isAdding && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                    <h3 className="text-lg font-semibold text-echo-text mb-4">
                        {editingId ? 'Edit Family Member' : 'Add New Family Member'}
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-echo-text mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                                placeholder="Enter family member's name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-echo-text mb-2">
                                Relationship
                            </label>
                            <input
                                type="text"
                                value={formData.relationship}
                                onChange={(e) => setFormData(prev => ({ ...prev, relationship: e.target.value }))}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                                placeholder="e.g., Son, Daughter, Spouse, Grandchild"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-echo-text mb-2">
                                Role
                            </label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        value="patient"
                                        checked={formData.role === 'patient'}
                                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as 'patient' }))}
                                        className="w-4 h-4 text-echo-primary focus:ring-echo-primary"
                                    />
                                    <span className="text-sm text-echo-text">Patient</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        value="caregiver"
                                        checked={formData.role === 'caregiver'}
                                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as 'caregiver' }))}
                                        className="w-4 h-4 text-echo-primary focus:ring-echo-primary"
                                    />
                                    <span className="text-sm text-echo-text">Caregiver</span>
                                </label>
                            </div>
                            <p className="text-xs text-echo-textMuted mt-1">
                                Designate if this person is a patient or caregiver in the family
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-echo-text mb-2">
                                Photo
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-echo-primary focus:border-transparent"
                            />
                            {photoPreview && (
                                <div className="mt-3">
                                    <img
                                        src={photoPreview}
                                        alt="Preview"
                                        className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex gap-3 pt-4">
                            <button
                                onClick={handleSave}
                                className="flex-1 bg-echo-primary text-white py-2 rounded-lg font-medium hover:bg-echo-primary/90 transition-colors"
                            >
                                {editingId ? 'Update' : 'Add'} Family Member
                            </button>
                            <button
                                onClick={handleCancel}
                                className="flex-1 bg-gray-100 text-echo-text py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Family Members List */}
            <div className="space-y-4">
                {familyMembers.length === 0 ? (
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
                        <p className="text-echo-textMuted">No family members added yet</p>
                        <p className="text-sm text-echo-textMuted mt-2">
                            Add family members to enable photo rotation and recognition flashcards
                        </p>
                    </div>
                ) : (
                    familyMembers.map(member => (
                        <div
                            key={member.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-6"
                        >
                            {member.photoUrl ? (
                                <img
                                    src={member.photoUrl}
                                    alt={member.name}
                                    className="w-20 h-20 object-cover rounded-lg border-2 border-gray-200"
                                />
                            ) : (
                                <div className="w-20 h-20 bg-echo-primary/10 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl font-bold text-echo-primary">
                                        {member.name[0]}
                                    </span>
                                </div>
                            )}

                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="text-lg font-semibold text-echo-text">
                                        {member.name}
                                    </h4>
                                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${member.role === 'caregiver'
                                        ? 'bg-echo-primary/10 text-echo-primary'
                                        : 'bg-echo-secondary/10 text-echo-secondary'
                                        }`}>
                                        {member.role === 'caregiver' ? 'Caregiver' : 'Patient'}
                                    </span>
                                </div>
                                <p className="text-sm text-echo-textMuted">
                                    {member.relationship}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(member)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-echo-text hover:bg-gray-50 transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(member.id)}
                                    className="px-4 py-2 border border-red-300 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {familyMembers.length > 0 && (
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-800">
                        <strong>Tip:</strong> Photos will automatically rotate on the patient home screen.
                        Family recognition flashcards use these photos to help memory retention.
                    </p>
                </div>
            )}
        </div>
    );
};
