import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  query, 
  where,
  onSnapshot
} from 'firebase/firestore';
import { db } from './config';

// Get user's collection reference
const getUserCollection = (userId, collectionName) => {
  return collection(db, 'users', userId, collectionName);
};

// PEOPLE
export const savePeople = async (userId, people) => {
  try {
    const peopleRef = collection(db, 'users', userId, 'people');
    
    // Save each person as a separate document
    const promises = people.map(person => 
      setDoc(doc(peopleRef, person.id), person)
    );
    
    await Promise.all(promises);
    return { error: null };
  } catch (error) {
    console.error('Error saving people:', error);
    return { error: error.message };
  }
};

export const loadPeople = async (userId) => {
  try {
    const peopleRef = getUserCollection(userId, 'people');
    const snapshot = await getDocs(peopleRef);
    const people = snapshot.docs.map(doc => doc.data());
    return { data: people, error: null };
  } catch (error) {
    console.error('Error loading people:', error);
    return { data: [], error: error.message };
  }
};

export const deletePerson = async (userId, personId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'people', personId));
    return { error: null };
  } catch (error) {
    console.error('Error deleting person:', error);
    return { error: error.message };
  }
};

// PRAYER REQUESTS
export const savePrayerRequests = async (userId, prayers) => {
  try {
    const prayersRef = collection(db, 'users', userId, 'prayers');
    
    const promises = prayers.map(prayer => 
      setDoc(doc(prayersRef, prayer.id), prayer)
    );
    
    await Promise.all(promises);
    return { error: null };
  } catch (error) {
    console.error('Error saving prayers:', error);
    return { error: error.message };
  }
};

export const loadPrayerRequests = async (userId) => {
  try {
    const prayersRef = getUserCollection(userId, 'prayers');
    const snapshot = await getDocs(prayersRef);
    const prayers = snapshot.docs.map(doc => doc.data());
    return { data: prayers, error: null };
  } catch (error) {
    console.error('Error loading prayers:', error);
    return { data: [], error: error.message };
  }
};

export const deletePrayerRequest = async (userId, prayerId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'prayers', prayerId));
    return { error: null };
  } catch (error) {
    console.error('Error deleting prayer:', error);
    return { error: error.message };
  }
};

// FOLLOW-UPS
export const saveFollowUps = async (userId, followUps) => {
  try {
    const followUpsRef = collection(db, 'users', userId, 'followups');
    
    const promises = followUps.map(followUp => 
      setDoc(doc(followUpsRef, followUp.id), followUp)
    );
    
    await Promise.all(promises);
    return { error: null };
  } catch (error) {
    console.error('Error saving follow-ups:', error);
    return { error: error.message };
  }
};

export const loadFollowUps = async (userId) => {
  try {
    const followUpsRef = getUserCollection(userId, 'followups');
    const snapshot = await getDocs(followUpsRef);
    const followUps = snapshot.docs.map(doc => doc.data());
    return { data: followUps, error: null };
  } catch (error) {
    console.error('Error loading follow-ups:', error);
    return { data: [], error: error.message };
  }
};

export const deleteFollowUp = async (userId, followUpId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'followups', followUpId));
    return { error: null };
  } catch (error) {
    console.error('Error deleting follow-up:', error);
    return { error: error.message };
  }
};

// Real-time listeners (optional - for live updates)
export const subscribeToPeople = (userId, callback) => {
  const peopleRef = getUserCollection(userId, 'people');
  return onSnapshot(peopleRef, (snapshot) => {
    const people = snapshot.docs.map(doc => doc.data());
    callback(people);
  });
};

export const subscribeToPrayerRequests = (userId, callback) => {
  const prayersRef = getUserCollection(userId, 'prayers');
  return onSnapshot(prayersRef, (snapshot) => {
    const prayers = snapshot.docs.map(doc => doc.data());
    callback(prayers);
  });
};

export const subscribeToFollowUps = (userId, callback) => {
  const followUpsRef = getUserCollection(userId, 'followups');
  return onSnapshot(followUpsRef, (snapshot) => {
    const followUps = snapshot.docs.map(doc => doc.data());
    callback(followUps);
  });
};

// RESOURCES
export const saveResources = async (userId, resources) => {
  try {
    const resourcesRef = collection(db, 'users', userId, 'resources');
    
    const promises = resources.map(resource => 
      setDoc(doc(resourcesRef, resource.id), resource)
    );
    
    await Promise.all(promises);
    return { error: null };
  } catch (error) {
    console.error('Error saving resources:', error);
    return { error: error.message };
  }
};

export const loadResources = async (userId) => {
  try {
    const resourcesRef = getUserCollection(userId, 'resources');
    const snapshot = await getDocs(resourcesRef);
    const resources = snapshot.docs.map(doc => doc.data());
    return { data: resources, error: null };
  } catch (error) {
    console.error('Error loading resources:', error);
    return { data: [], error: error.message };
  }
};

export const deleteResource = async (userId, resourceId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'resources', resourceId));
    return { error: null };
  } catch (error) {
    console.error('Error deleting resource:', error);
    return { error: error.message };
  }
};

export const subscribeToResources = (userId, callback) => {
  const resourcesRef = getUserCollection(userId, 'resources');
  return onSnapshot(resourcesRef, (snapshot) => {
    const resources = snapshot.docs.map(doc => doc.data());
    callback(resources);
  });
};
