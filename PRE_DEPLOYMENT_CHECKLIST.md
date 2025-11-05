# Pre-Deployment Checklist

Before deploying DiscipleTrack to Netlify, make sure you've completed these steps:

## ✅ Firebase Configuration

- [ ] Firebase project created
- [ ] Firebase config added to `src/firebase/config.js`
- [ ] Email/Password authentication enabled in Firebase Console
- [ ] Firestore Database created
- [ ] Firestore security rules published:
  ```javascript
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /users/{userId}/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      match /sharedResources/{document=**} {
        allow read: if request.auth != null;
      }
    }
  }
  ```

## ✅ Local Testing

- [ ] App runs locally without errors (`npm run dev`)
- [ ] Can create an account and sign in
- [ ] Can add people, follow-ups, and prayer requests
- [ ] Resources tab loads (shared and personal)
- [ ] Verse of the Day displays correctly
- [ ] All tabs work properly
- [ ] Production build works (`npm run build && npm run preview`)

## ✅ Code Quality

- [ ] No console errors in browser
- [ ] No build warnings
- [ ] Firebase credentials are correct
- [ ] All features tested and working

## ✅ Git & GitHub

- [ ] Git initialized (`git init`)
- [ ] All files committed
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] `.gitignore` is working (node_modules not pushed)

## ✅ Netlify Files

- [ ] `netlify.toml` exists in root directory
- [ ] `.nvmrc` exists (specifies Node 18)
- [ ] `.gitignore` is comprehensive
- [ ] Build command is `npm run build`
- [ ] Publish directory is `dist`

## ✅ Documentation

- [ ] README.md is up to date
- [ ] DEPLOYMENT_GUIDE.md reviewed
- [ ] HOW_TO_ADD_SHARED_RESOURCES.md available
- [ ] FIREBASE_SETUP.md available

## ✅ Optional Enhancements

- [ ] Add shared resources to Firebase (for all users)
- [ ] Update logo if desired
- [ ] Customize color scheme in `tailwind.config.js`
- [ ] Add more verses to VerseOfTheDay component

## 🚀 Ready to Deploy!

Once all items are checked:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub and select your repository
   - Netlify will auto-detect settings from `netlify.toml`
   - Click "Deploy site"

3. **Post-Deployment:**
   - [ ] Add Netlify domain to Firebase authorized domains
   - [ ] Test the live site
   - [ ] Share with your ministry team!

## 📝 Notes

- Firebase free tier: 50K reads/day, 20K writes/day
- Netlify free tier: 100 GB bandwidth/month, 300 build minutes/month
- Both are more than enough for campus ministry use!

## 🆘 Need Help?

- Check `DEPLOYMENT_GUIDE.md` for detailed instructions
- Review Firebase Console for any errors
- Check Netlify build logs if deployment fails
- Verify all checklist items above

---

**You've got this!** 💪✝️
