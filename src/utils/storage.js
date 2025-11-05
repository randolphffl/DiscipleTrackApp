// LocalStorage utility functions
const STORAGE_KEYS = {
  PEOPLE: 'discipletrack_people',
  PRAYER_REQUESTS: 'discipletrack_prayers',
  FOLLOW_UPS: 'discipletrack_followups',
};

export const loadFromStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Error loading ${key} from storage:`, error);
    return null;
  }
};

export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
};

export const loadPeople = () => loadFromStorage(STORAGE_KEYS.PEOPLE) || [];
export const savePeople = (people) => saveToStorage(STORAGE_KEYS.PEOPLE, people);

export const loadPrayerRequests = () => loadFromStorage(STORAGE_KEYS.PRAYER_REQUESTS) || [];
export const savePrayerRequests = (prayers) => saveToStorage(STORAGE_KEYS.PRAYER_REQUESTS, prayers);

export const loadFollowUps = () => loadFromStorage(STORAGE_KEYS.FOLLOW_UPS) || [];
export const saveFollowUps = (followUps) => saveToStorage(STORAGE_KEYS.FOLLOW_UPS, followUps);
