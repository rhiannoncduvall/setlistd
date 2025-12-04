# Authentication Flow Testing Guide

## Prerequisites
✅ Dev server is running on http://localhost:5173
✅ Firebase is configured in `.env.local`
✅ Firebase project has Google Authentication enabled

## Testing Steps

### 1. Open the Application
- Navigate to http://localhost:5173 in your browser
- You should see the landing page with:
  - "Setlistd" heading in electric-violet
  - "Letterboxd for concerts" tagline
  - "Sign in with Google" button

### 2. Test Sign-In Flow
1. **Click "Sign in with Google"**
   - Should open Google sign-in popup
   - Button should show "Signing in..." while processing
   
2. **Complete Google Sign-In**
   - Select your Google account
   - Grant permissions if prompted
   
3. **Verify Success**
   - Popup should close automatically
   - Landing page should update to show:
     - Welcome message with your name
     - "Go to Dashboard" button
     - Sign out button
   - User profile should be created in Firestore

### 3. Test Dashboard Access
1. **Click "Go to Dashboard"**
   - Should navigate to `/dashboard`
   - Should see dashboard page with welcome message
   - Should see your profile info

2. **Test Direct URL Access**
   - Try navigating directly to http://localhost:5173/dashboard
   - If not signed in, should redirect to landing page
   - If signed in, should show dashboard

### 4. Test Sign-Out Flow
1. **Click "Sign Out" button**
   - Should sign out successfully
   - Should redirect to landing page
   - Should show "Sign in with Google" button again

### 5. Test Auth Persistence
1. **Sign in again**
2. **Refresh the page (F5 or Cmd+R)**
   - Should remain signed in
   - Should not require re-authentication
   - User state should persist

### 6. Test Protected Routes
1. **Sign out**
2. **Try to access** http://localhost:5173/dashboard directly
   - Should redirect to landing page
   - Should not show dashboard content

## Expected Console Output

### Successful Sign-In
- No errors in browser console
- Firebase auth state change logged
- User profile fetched successfully

### Common Issues to Check

1. **"Firebase: Error (auth/configuration-not-found)"**
   - Check `.env.local` has all Firebase config values
   - Restart dev server after adding env variables

2. **"Missing or insufficient permissions"**
   - Check Firestore security rules are deployed
   - Verify rules allow authenticated users

3. **"Firebase App named '[DEFAULT]' already exists"**
   - This is usually fine, Firebase handles it
   - If persistent, check for duplicate Firebase initialization

4. **CORS errors**
   - Check Firebase project settings
   - Verify authorized domains include localhost

5. **Google Sign-In popup blocked**
   - Check browser popup blocker settings
   - Allow popups for localhost

## Firestore Verification

After signing in, check Firestore Console:
1. Go to Firebase Console → Firestore Database
2. Check `users` collection
3. Should see a document with your user ID
4. Document should contain:
   - `email`
   - `display_name`
   - `photo_url`
   - `created_at`

## Browser DevTools Checklist

- [ ] Open DevTools (F12 or Cmd+Option+I)
- [ ] Check Console tab for errors
- [ ] Check Network tab for Firebase API calls
- [ ] Check Application tab → Local Storage for Firebase auth tokens
- [ ] Verify no CORS errors

## Success Criteria

✅ Can sign in with Google
✅ User profile created in Firestore
✅ Can access protected dashboard route
✅ Can sign out successfully
✅ Auth state persists on page refresh
✅ Protected routes redirect when not authenticated

