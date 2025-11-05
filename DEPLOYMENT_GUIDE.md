# DiscipleTrack Deployment Guide - Netlify

This guide will walk you through deploying DiscipleTrack to Netlify.

## Prerequisites

✅ Firebase project set up and configured  
✅ GitHub account  
✅ Netlify account (free tier is fine)  
✅ Git installed on your computer  

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit - DiscipleTrack app"
```

### 1.2 Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `DiscipleTrack` (or your preferred name)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/DiscipleTrack.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 2: Deploy to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended)

1. **Log in to Netlify**: Go to [netlify.com](https://netlify.com) and sign in

2. **Import from Git**:
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub account
   - Select your `DiscipleTrack` repository

3. **Configure Build Settings**:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build` (should be auto-detected)
   - **Publish directory**: `dist` (should be auto-detected)
   - **Build settings**: Leave other settings as default

4. **Add Environment Variables** (if needed):
   - Click "Show advanced"
   - Add any environment variables (though Firebase config is in the code)
   - Click "Deploy site"

5. **Wait for Deployment**:
   - Netlify will build and deploy your site
   - This usually takes 2-5 minutes
   - You'll see a randomly generated URL like `random-name-123456.netlify.app`

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Step 3: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to **Site settings** → **Domain management**
2. Click "Add custom domain"
3. Enter your domain name
4. Follow instructions to configure DNS

## Step 4: Verify Deployment

1. **Visit your site**: Click the URL provided by Netlify
2. **Test authentication**: Try creating an account
3. **Test features**: Add people, follow-ups, prayers, resources
4. **Check mobile**: Test on your phone

## Step 5: Configure Firebase for Production

### Update Firebase Authorized Domains

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Authentication** → **Settings** → **Authorized domains**
4. Click "Add domain"
5. Add your Netlify domain (e.g., `your-app.netlify.app`)
6. If using custom domain, add that too

## Continuous Deployment

Netlify is now set up for continuous deployment! Every time you push to GitHub:

```bash
# Make changes to your code
git add .
git commit -m "Description of changes"
git push origin main
```

Netlify will automatically:
1. Detect the push
2. Build your app
3. Deploy the new version
4. Your site updates in 2-5 minutes!

## Environment Variables (If Needed)

If you want to use environment variables instead of hardcoded Firebase config:

### 1. Create `.env` file locally (already in .gitignore):

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2. Update `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

### 3. Add to Netlify:
- Go to **Site settings** → **Environment variables**
- Add each variable with the same names

## Troubleshooting

### Build Fails

**Check build logs** in Netlify dashboard:
- Look for error messages
- Common issues:
  - Missing dependencies: Run `npm install` locally
  - Build errors: Run `npm run build` locally to test
  - Node version: Ensure Node 18+ (set in netlify.toml)

### Site Loads but Shows Errors

1. **Check browser console** (F12):
   - Look for Firebase errors
   - Check network tab for failed requests

2. **Verify Firebase config**:
   - Ensure all values are correct
   - Check authorized domains in Firebase

3. **Check Firestore rules**:
   - Ensure rules are published
   - Verify they allow authenticated users

### Authentication Not Working

1. **Add Netlify domain to Firebase**:
   - Firebase Console → Authentication → Settings → Authorized domains
   - Add your `.netlify.app` domain

2. **Check Firebase Auth is enabled**:
   - Email/Password should be enabled

### Resources Not Loading

1. **Check Firestore rules**:
   - Ensure `sharedResources` collection is readable
   - Rules should allow read access

2. **Verify collection exists**:
   - Firebase Console → Firestore Database
   - Check `sharedResources` collection has documents

## Performance Optimization

The `netlify.toml` file includes:
- ✅ SPA routing (all routes go to index.html)
- ✅ Security headers
- ✅ Cache optimization for assets
- ✅ Lighthouse plugin for monitoring

## Monitoring

### Netlify Analytics (Optional - Paid)
- Track page views
- Monitor performance
- See user locations

### Firebase Analytics (Free)
- Add Firebase Analytics to track usage
- Monitor authentication events
- Track feature usage

## Updating Your Site

To update your deployed site:

```bash
# 1. Make your changes locally
# 2. Test locally
npm run dev

# 3. Commit and push
git add .
git commit -m "Your update description"
git push origin main

# 4. Netlify automatically deploys!
```

## Rollback

If something goes wrong:

1. Go to Netlify dashboard
2. Click "Deploys"
3. Find a previous working deploy
4. Click "Publish deploy"

## Custom Domain Setup

### Using Netlify DNS (Easiest)

1. Buy domain from any registrar
2. In Netlify: **Domain settings** → **Add custom domain**
3. Follow Netlify's instructions to update nameservers
4. SSL certificate is automatic!

### Using External DNS

1. Add custom domain in Netlify
2. Add DNS records at your registrar:
   - A record: `104.198.14.52`
   - CNAME record: `www` → `your-site.netlify.app`
3. Wait for DNS propagation (up to 48 hours)

## Security Checklist

✅ Firebase config is safe to expose (it's client-side)  
✅ Firestore security rules are properly configured  
✅ HTTPS is enabled (automatic with Netlify)  
✅ Environment variables for sensitive data (if any)  
✅ Authorized domains configured in Firebase  

## Cost

- **Netlify**: Free tier includes:
  - 100 GB bandwidth/month
  - 300 build minutes/month
  - Automatic SSL
  - Continuous deployment
  
- **Firebase**: Free tier includes:
  - 50,000 reads/day
  - 20,000 writes/day
  - 1 GB storage
  - More than enough for campus ministry!

## Support

If you encounter issues:
1. Check Netlify build logs
2. Check browser console
3. Verify Firebase configuration
4. Review this guide

---

**Congratulations!** Your DiscipleTrack app is now live! 🎉

Share your Netlify URL with your ministry team and start tracking discipleship!
