# Offline Version (localStorage)

If you prefer to use DiscipleTrack without Firebase authentication and cloud storage, you can use the offline version that stores data locally in your browser.

## Switching to Offline Version

The offline version is saved in `src/AppLocalStorage.jsx`. To use it:

1. Rename the current `src/App.jsx` to `src/AppWithAuth.jsx`
2. Rename `src/AppLocalStorage.jsx` to `src/App.jsx`
3. Restart your development server

## Differences

### Offline Version (localStorage)
✅ No setup required - works immediately  
✅ No internet connection needed  
✅ Completely private - data never leaves your device  
✅ No account creation needed  
❌ Data only available on one device/browser  
❌ Data lost if browser cache is cleared  
❌ No backup or sync capabilities  

### Cloud Version (Firebase)
✅ Access data from any device  
✅ Automatic cloud backup  
✅ Data syncs across devices  
✅ Secure user accounts  
✅ Data persists even if browser cache is cleared  
❌ Requires Firebase setup  
❌ Requires internet connection  
❌ Requires account creation  

## Recommendation

We recommend using the **Cloud Version (Firebase)** for:
- Multiple device access
- Team collaboration (future feature)
- Data backup and security
- Long-term ministry tracking

Use the **Offline Version** only if:
- You cannot set up Firebase
- You need immediate offline access
- You're testing or demoing the app
- You have privacy concerns about cloud storage

## Note

Both versions have identical features and UI. The only difference is where the data is stored (browser localStorage vs. Firebase Firestore).
