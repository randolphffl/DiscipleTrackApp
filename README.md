# DiscipleTrack - Campus Ministry Dashboard

A modern, mobile-friendly React application for campus ministry leaders and student disciples to track outreach, discipleship progress, follow-ups, and prayer requests.

## Logo Design

The DiscipleTrack logo features a minimal fish hook shape that forms a Christian Ichthys (fish symbol) with an integrated cross at the top. This design symbolizes:
- **Fish Hook**: "Fishers of men" (Matthew 4:19) - evangelism and outreach
- **Ichthys (Fish)**: Ancient Christian symbol of faith and community
- **Cross**: Christ at the center of all ministry
- **Flowing Lines**: Care, connection, and the discipleship journey

Colors: Navy Blue (#0A2540) and Soft Gold (#D4AF37)

See [LOGO_DESIGN.md](./LOGO_DESIGN.md) for complete design documentation and usage guidelines.

## Features

### 👥 People Management
- Add and manage contacts with names, phone numbers, and custom tags
- Track discipleship journey with 5 status levels:
  - Interested
  - Gospel Shared
  - Decided for Jesus
  - Baptized
  - Discipling
- Add personal notes for each contact
- Search and filter by name, phone, tags, or status

### 📅 Follow-up Tracking
- Schedule follow-up meetings with date and time
- Visual indicators for upcoming, overdue, and completed follow-ups
- One-click calendar integration:
  - Add to Google Calendar
  - Download .ics file for other calendar apps
- Mark follow-ups as complete
- Automatic highlighting of urgent follow-ups (today/tomorrow)

### 🙏 Prayer Requests
- Track prayer requests for each person
- Mark prayers as answered
- View active vs. answered prayer statistics
- Filter by active, answered, or all requests

### 📊 Dashboard & Analytics
- Real-time statistics overview
- Discipleship journey progress visualization
- Next upcoming follow-ups at a glance
- Recently added people
- Overdue follow-up alerts

### 🔐 User Authentication & Cloud Storage
- Create an account with email and password
- Secure authentication with Firebase Auth
- All data stored in cloud (Firebase Firestore)
- Access your data from any device, anywhere
- Data automatically syncs across devices
- Each user's data is private and secure

### 📱 Responsive Design
- Mobile-first design approach
- Clean, professional UI with Tailwind CSS
- Works seamlessly on phones, tablets, and desktops

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icon library
- **date-fns** - Date manipulation and formatting
- **Firebase** - Authentication and cloud database
  - Firebase Auth - User authentication
  - Cloud Firestore - NoSQL cloud database

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. **Set up Firebase** (Required for authentication and data storage):
   - Follow the detailed guide in [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
   - Create a Firebase project
   - Enable Authentication and Firestore
   - Copy your Firebase config to `src/firebase/config.js`

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

6. Create an account and start tracking your ministry!

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory, ready to be deployed to any static hosting service.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Deployment

### Deploy to Netlify

DiscipleTrack is optimized for Netlify deployment with automatic configuration.

**Quick Deploy:**
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will automatically detect the build settings from `netlify.toml`
4. Your app will be live in minutes!

**Detailed Instructions:**
See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete step-by-step instructions including:
- GitHub setup
- Netlify configuration
- Firebase authorized domains
- Custom domain setup
- Continuous deployment
- Troubleshooting

**What's Included:**
- ✅ `netlify.toml` - Netlify configuration with optimized settings
- ✅ `.nvmrc` - Node version specification
- ✅ Comprehensive `.gitignore`
- ✅ SPA routing configuration
- ✅ Security headers
- ✅ Asset caching optimization

## Usage Guide

### Adding a Person

1. Click the "Add Person" button in the header
2. Fill in their name (required), phone, status, tags, and notes
3. Click "Add Person" to save

### Scheduling a Follow-up

1. Go to the "People" tab
2. Find the person you want to follow up with
3. Click the "Follow-up" button on their card
4. Enter the meeting title, date/time, and optional notes
5. Click "Add Follow-up"

### Adding to Calendar

From the "Follow-ups" tab:
- Click "Google Calendar" to open Google Calendar with the event pre-filled
- Click "Download .ics" to download a calendar file compatible with Outlook, Apple Calendar, etc.

### Adding a Prayer Request

1. Go to the "People" tab
2. Find the person
3. Click the "Prayer" button on their card
4. Enter the prayer request
5. Click "Add Prayer"

### Viewing Statistics

Navigate to the "Dashboard" tab to see:
- Total people count
- Active and answered prayer requests
- Upcoming and overdue follow-ups
- Discipleship journey progress
- Next scheduled follow-ups
- Recently added people

## Data Management

### Backup Your Data

Since data is stored in localStorage, you can backup by:
1. Opening browser DevTools (F12)
2. Going to Application > Local Storage
3. Copying the values for keys starting with `discipletrack_`

### Import Data

To restore data:
1. Open browser DevTools (F12)
2. Go to Application > Local Storage
3. Paste your backed-up data into the corresponding keys

### Clear All Data

To reset the application:
1. Open browser DevTools (F12)
2. Go to Application > Local Storage
3. Delete all keys starting with `discipletrack_`
4. Refresh the page

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Deployment

This app can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Push the `dist` folder to a gh-pages branch
- **Firebase Hosting**: Use Firebase CLI to deploy

## License

This project is open source and available for use by campus ministries and churches.

## Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ for campus ministry leaders and student disciples
