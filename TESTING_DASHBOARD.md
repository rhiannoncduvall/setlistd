# Dashboard & Search Functionality Testing Guide

## Prerequisites
✅ Dev server running on http://localhost:5173
✅ User is signed in
✅ Setlist.fm API key configured in `.env.local`
✅ Vite proxy configured

## Test 1: Dashboard Loads Recent Concerts

### Steps:
1. **Navigate to Dashboard**
   - Sign in if not already signed in
   - Should automatically redirect to `/dashboard`
   - OR manually navigate to http://localhost:5173/dashboard

2. **Verify Recent Concerts Display**
   - ✅ Should see "Recent Concerts" heading
   - ✅ Should see concert cards displayed in a grid
   - ✅ Each card should show:
     - Artist name
     - Venue name and location
     - Date
     - Tour name (if available)

3. **Check Loading State**
   - ✅ Should see loading spinner while fetching
   - ✅ Should transition to concert cards when loaded

### Expected Result:
- Dashboard loads with recent Taylor Swift concerts (or other recent concerts)
- Cards are displayed in a responsive grid (1 column mobile, 2-3 columns desktop)
- No errors in browser console

---

## Test 2: Search Functionality

### Steps:
1. **Use Search Bar**
   - Type an artist name in the search bar (e.g., "The Beatles", "Radiohead", "Beyoncé")
   - Press Enter or wait for search to trigger

2. **Verify Search Results**
   - ✅ Should see "Search Results" heading
   - ✅ Should see count of results
   - ✅ Should display concert cards matching the search
   - ✅ Loading spinner should appear during search

3. **Test Different Searches**
   - Try searching for:
     - Popular artists (e.g., "Taylor Swift", "Ed Sheeran")
     - Less common artists
     - Partial names
   - ✅ Should return relevant results

4. **Test Empty Search**
   - Clear the search bar
   - ✅ Should return to showing recent concerts

### Expected Result:
- Search returns relevant concert results
- Results update dynamically
- No errors during search

---

## Test 3: Concert Card Interaction

### Steps:
1. **Click on a Concert Card**
   - Click any concert card from dashboard or search results
   - ✅ Should navigate to `/concert/{id}`

2. **Verify Navigation**
   - ✅ URL should change to concert detail page
   - ✅ Should see concert detail page

### Expected Result:
- Smooth navigation to concert detail page
- No broken links

---

## Test 4: Concert Detail Page

### Steps:
1. **View Concert Details**
   - Should see:
     - ✅ Artist name (large heading)
     - ✅ Venue information (name, city, country)
     - ✅ Date of concert
     - ✅ Tour name (if available)

2. **View Setlist**
   - ✅ Should see "Setlist" section
   - ✅ Should list songs in order
   - ✅ Should show song names
   - ✅ Should show covers/info if available

3. **Test "Log This Concert" Button**
   - ✅ Should see "Log This Concert" button
   - ✅ Button should be visible and clickable
   - (Functionality will be implemented in next phase)

4. **Test Back Button**
   - Click "Back to Dashboard"
   - ✅ Should return to dashboard
   - ✅ Should maintain search state (if applicable)

### Expected Result:
- Full concert information displayed
- Setlist shown if available
- Navigation works correctly

---

## Test 5: Error Handling

### Steps:
1. **Test Network Error**
   - Disconnect internet temporarily
   - Try to search or load dashboard
   - ✅ Should show error message
   - ✅ Should not crash the app

2. **Test Invalid Search**
   - Search for "asdfghjkl12345" (unlikely to return results)
   - ✅ Should handle gracefully
   - ✅ Should show "No concerts found" message

3. **Test API Errors**
   - Check browser console for API errors
   - ✅ Should log errors appropriately
   - ✅ Should show user-friendly error messages

### Expected Result:
- Errors are handled gracefully
- User sees helpful error messages
- App doesn't crash

---

## Test 6: Responsive Design

### Steps:
1. **Test on Different Screen Sizes**
   - Desktop (1920x1080 or larger)
   - Tablet (768px - 1024px)
   - Mobile (375px - 767px)

2. **Verify Layout**
   - ✅ Grid adjusts to screen size
   - ✅ Text is readable
   - ✅ Buttons are clickable
   - ✅ No horizontal scrolling

### Expected Result:
- Responsive design works on all screen sizes
- Content is accessible and usable

---

## Browser Console Checks

### Open DevTools (F12 or Cmd+Option+I)

**Console Tab:**
- [ ] No CORS errors
- [ ] No JavaScript errors
- [ ] API requests logging correctly
- [ ] No proxy errors

**Network Tab:**
- [ ] API requests going to `/api/setlist/*`
- [ ] Requests returning 200 status
- [ ] Response times are reasonable
- [ ] No failed requests

**Application Tab:**
- [ ] Firebase auth tokens present
- [ ] User data loaded correctly

---

## Quick Test Checklist

- [ ] Dashboard loads with recent concerts
- [ ] Search bar is visible and functional
- [ ] Can search for artists
- [ ] Search results display correctly
- [ ] Can click on concert cards
- [ ] Concert detail page loads
- [ ] Setlist displays (if available)
- [ ] Back button works
- [ ] No console errors
- [ ] Responsive design works
- [ ] Error messages display appropriately

---

## Common Issues & Solutions

### Issue: "ERR_CONNECTION_REFUSED"
**Solution:** 
- Restart dev server
- Check that Vite proxy is configured correctly
- Verify API key is in `.env.local`

### Issue: "No concerts found"
**Solution:**
- Check Setlist.fm API key is valid
- Try searching for a popular artist
- Check browser console for API errors

### Issue: CORS errors
**Solution:**
- Verify Vite proxy is working
- Check `vite.config.js` proxy configuration
- Restart dev server after config changes

### Issue: Concert cards not displaying
**Solution:**
- Check browser console for errors
- Verify API response structure
- Check that `ConcertCard` component is receiving data

---

## Success Criteria

✅ Dashboard loads recent concerts automatically
✅ Search functionality works correctly
✅ Concert cards display with all information
✅ Navigation to detail page works
✅ Concert detail page shows full information
✅ Setlist displays correctly
✅ Error handling works gracefully
✅ Responsive design functions properly
✅ No console errors
✅ All features work as expected

---

**Ready to test!** Open http://localhost:5173/dashboard and start testing.

