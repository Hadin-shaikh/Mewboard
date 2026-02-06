/**
 * LocalStorage wrapper with type safety and error handling
 */

const STORAGE_KEYS = {
  PATIENT_PROFILE: 'echo_patient_profile',
  CAREGIVER_PIN: 'echo_caregiver_pin',
  TASKS: 'echo_tasks',
  TASK_COMPLETIONS: 'echo_task_completions',
  FAMILY_MEMBERS: 'echo_family_members',
  UPLOADED_IMAGES: 'echo_uploaded_images',
  APP_SETTINGS: 'echo_app_settings',
  LOCATION_PERMISSION: 'echo_location_permission',
} as const;

export const storage = {
  // Generic get/set
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Storage get error for key ${key}:`, error);
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Storage set error for key ${key}:`, error);
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Storage remove error for key ${key}:`, error);
    }
  },

  // Typed accessors
  getPatientProfile(): any {
    return this.get(STORAGE_KEYS.PATIENT_PROFILE);
  },

  setPatientProfile(profile: any): void {
    this.set(STORAGE_KEYS.PATIENT_PROFILE, profile);
  },

  getCaregiverPin(): string | null {
    return this.get<string>(STORAGE_KEYS.CAREGIVER_PIN);
  },

  setCaregiverPin(pin: string): void {
    this.set(STORAGE_KEYS.CAREGIVER_PIN, pin);
  },

  getTasks(): any[] {
    return this.get(STORAGE_KEYS.TASKS) || [];
  },

  setTasks(tasks: any[]): void {
    this.set(STORAGE_KEYS.TASKS, tasks);
  },

  getTaskCompletions(): any[] {
    return this.get(STORAGE_KEYS.TASK_COMPLETIONS) || [];
  },

  setTaskCompletions(completions: any[]): void {
    this.set(STORAGE_KEYS.TASK_COMPLETIONS, completions);
  },

  getFamilyMembers(): any[] {
    return this.get(STORAGE_KEYS.FAMILY_MEMBERS) || [];
  },

  setFamilyMembers(members: any[]): void {
    this.set(STORAGE_KEYS.FAMILY_MEMBERS, members);
  },

  getUploadedImages(): string[] {
    return this.get(STORAGE_KEYS.UPLOADED_IMAGES) || [];
  },

  setUploadedImages(images: string[]): void {
    this.set(STORAGE_KEYS.UPLOADED_IMAGES, images);
  },

  getAppSettings(): any {
    return this.get(STORAGE_KEYS.APP_SETTINGS) || {
      photoRotationInterval: 15,
      flashcardFrequency: 30,
    };
  },

  setAppSettings(settings: any): void {
    this.set(STORAGE_KEYS.APP_SETTINGS, settings);
  },
};

export { STORAGE_KEYS };