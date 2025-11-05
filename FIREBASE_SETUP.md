# Firebase Setup Guide for DiscipleTrack

This guide will help you set up Firebase Authentication and Firestore Database for DiscipleTrack so users can create accounts and access their data from anywhere.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `DiscipleTrack` (or your preferred name)
4. (Optional) Enable Google Analytics
5. Click "Create project"

## Step 2: Register Your Web App

1. In your Firebase project, click the **Web icon** (`</>`) to add a web app
2. Enter app nickname: `DiscipleTrack Web`
3. **Do NOT** check "Also set up Firebase Hosting" (unless you want to deploy there)
4. Click "Register app"
5. You'll see your Firebase configuration - **keep this page open!**

## Step 3: Copy Firebase Configuration

1. From the Firebase Console, copy your configuration object
2. Open `src/firebase/config.js` in your project
3. Replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_ACTUAL_AUTH_DOMAIN",
  projectId: "YOUR_ACTUAL_PROJECT_ID",
  storageBucket: "YOUR_ACTUAL_STORAGE_BUCKET",
  messagingSenderId: "YOUR_ACTUAL_MESSAGING_SENDER_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

**Example:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstu",
  authDomain: "discipletrack-12345.firebaseapp.com",
  projectId: "discipletrack-12345",
  storageBucket: "discipletrack-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Step 4: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click "Get started"
3. Click on **Sign-in method** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

## Step 5: Set Up Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode** (we'll set rules next)
4. Select a Cloud Firestore location (choose closest to your users)
5. Click "Enable"

## Step 6: Configure Firestore Security Rules

1. In Firestore Database, go to the **Rules** tab
2. Replace the default rules with these:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

**What these rules do:**
- Users must be authenticated to access data
- Users can only access their own data (based on their user ID)
- Prevents unauthorized access to other users' information

## Step 7: Test Your Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:3000`

3. You should see the login/signup page

4. Try creating an account:
   - Enter your name, email, and password
   - Click "Create Account"
   - You should be logged in and see the dashboard

5. Verify in Firebase Console:
   - Go to **Authentication** → **Users** - you should see your new user
   - Go to **Firestore Database** - you should see a `users` collection

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure you've replaced the placeholder config in `src/firebase/config.js`
- Check that all config values are correct

### "Missing or insufficient permissions"
- Check your Firestore security rules
- Make sure you're signed in
- Verify the rules allow access to `/users/{userId}`

### "Firebase: Error (auth/email-already-in-use)"
- This email is already registered
- Try signing in instead of signing up
- Or use a different email address

### Data not saving
- Check browser console for errors
- Verify Firestore rules are published
- Make sure you're signed in
- Check that your Firebase project has Firestore enabled

## Optional: Set Up Email Verification

To require users to verify their email:

1. In Firebase Console → **Authentication** → **Settings**
2. Under "User actions", enable "Email enumeration protection"
3. Update the sign-up code in `src/firebase/auth.js` to send verification email

## Security Best Practices

1. **Never commit your Firebase config to public repositories**
   - Add `.env` file to `.gitignore`
   - Use environment variables for sensitive data

2. **Keep Firestore rules strict**
   - Only allow authenticated users
   - Validate data structure
   - Limit read/write access

3. **Enable App Check** (optional but recommended)
   - Protects your backend from abuse
   - Go to Firebase Console → Build → App Check

## Data Structure

Your Firestore database will be organized as:

```
users/
  {userId}/
    people/
      {personId}/
        - name
        - phone
        - status
        - tags
        - notes
        - createdAt
    prayers/
      {prayerId}/
        - personId
        - request
        - answered
        - createdAt
    followups/
      {followupId}/
        - personId
        - title
        - date
        - notes
        - completed
        - createdAt
```

## Support

If you encounter issues:
1. Check the [Firebase Documentation](https://firebase.google.com/docs)
2. Review the browser console for error messages
3. Verify all setup steps were completed
4. Check Firebase Console for any alerts or issues

---

**Congratulations!** Your DiscipleTrack app now has user authentication and cloud storage! 🎉
