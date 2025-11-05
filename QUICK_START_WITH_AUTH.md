# Quick Start Guide - With Authentication

## Before You Begin

DiscipleTrack now uses Firebase for user authentication and cloud storage. You'll need to set up a free Firebase project first.

## Step 1: Set Up Firebase (One-Time Setup)

### Create Firebase Project (5 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it "DiscipleTrack" and click through the setup
4. Once created, click the Web icon (`</>`) to add a web app
5. Copy the configuration code shown

### Configure the App

1. Open `src/firebase/config.js`
2. Replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",           // Replace this
  authDomain: "YOUR_ACTUAL_AUTH_DOMAIN",   // Replace this
  projectId: "YOUR_ACTUAL_PROJECT_ID",     // Replace this
  storageBucket: "YOUR_ACTUAL_STORAGE_BUCKET",  // Replace this
  messagingSenderId: "YOUR_ACTUAL_SENDER_ID",   // Replace this
  appId: "YOUR_ACTUAL_APP_ID"              // Replace this
};
```

### Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click "Get started"
3. Enable **Email/Password** sign-in method

### Enable Firestore Database

1. Go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a location and click "Enable"

### Set Security Rules

1. In Firestore, go to **Rules** tab
2. Paste this code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

## Step 2: Run the App

```bash
npm run dev
```

Open `http://localhost:3000`

## Step 3: Create Your Account

1. You'll see the login/signup page
2. Click "Don't have an account? Sign up"
3. Enter:
   - Your full name
   - Email address
   - Password (at least 6 characters)
4. Click "Create Account"

## Step 4: Start Using DiscipleTrack

Once logged in, you can:

### Add Your First Person
1. Click "Add Person" button
2. Fill in their information
3. Select their discipleship status
4. Add tags like "Freshman", "Bible Study", etc.

### Schedule a Follow-up
1. Find the person in the People tab
2. Click "Follow-up" button
3. Set date, time, and notes
4. Add to your calendar with one click!

### Track Prayer Requests
1. Click "Prayer" button on a person's card
2. Enter the prayer request
3. Mark as answered when God responds!

### View Your Dashboard
- See statistics and progress
- View upcoming follow-ups
- Track discipleship journey progress

## Your Data is Safe

✅ **Secure**: Only you can access your data  
✅ **Cloud Backup**: Data is automatically backed up  
✅ **Multi-Device**: Access from phone, tablet, or computer  
✅ **Always Synced**: Changes sync across all your devices  

## Need Help?

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for detailed Firebase setup instructions.

## Want Offline Mode?

If you prefer to use the app without Firebase (data stored locally only), see [OFFLINE_VERSION.md](./OFFLINE_VERSION.md).

---

Happy discipling! 🙏✝️
