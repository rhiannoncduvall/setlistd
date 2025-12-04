# Firebase Setup Guide

Follow these steps to set up Firebase for the Setlistd project.

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" or "Create a project"
3. Enter project name: `setlistd` (or your preferred name)
4. Follow the setup wizard:
   - Disable Google Analytics (optional for MVP)
   - Click "Create project"

## 2. Enable Google Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Go to **Sign-in method** tab
4. Click on **Google** provider
5. Enable it and set:
   - Project support email: Your email
   - Click "Save"

## 3. Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (we'll update rules later)
4. Select a location (choose closest to your users)
5. Click "Enable"

## 4. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click the **Web** icon (`</>`)
4. Register app with nickname: "Setlistd Web"
5. Copy the Firebase configuration object

## 5. Set Environment Variables

1. Copy `env.example` to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Open `.env.local` and fill in your Firebase config values:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

## 6. Deploy Firestore Security Rules

1. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Use existing `firestore.rules` file
   - Use existing `firestore.indexes.json` file

4. Deploy the rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

5. Deploy the indexes:
   ```bash
   firebase deploy --only firestore:indexes
   ```

## 7. Verify Setup

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. The app should load without Firebase errors
3. Try signing in with Google (once authentication is implemented)

## Troubleshooting

### Common Issues

1. **"Firebase: Error (auth/configuration-not-found)"**
   - Check that all environment variables are set in `.env.local`
   - Restart the dev server after adding environment variables

2. **"Missing or insufficient permissions"**
   - Make sure Firestore security rules are deployed
   - Check that rules allow authenticated users

3. **"Firebase App named '[DEFAULT]' already exists"**
   - This usually means Firebase is initialized multiple times
   - Check that `firebase.js` only initializes once

## Next Steps

After Firebase is set up:
- Phase 3: Implement Authentication UI
- Phase 4: Build Landing Page
- Phase 5: Create Dashboard

