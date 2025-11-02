# Testing Guide - Smart Crop Technologies

## Overview
This guide helps you test all features of the Smart Crop Technologies platform, including the new AI Crop Detection and Weather Forecasting features.

---

## Prerequisites
- Web browser (Chrome, Firefox, Edge, or Safari)
- Local server running (Python server or direct file access)
- Access to http://localhost:8000 or file path
- Sample crop images for testing (optional)

---

## 🔍 How to Test All Features

### **1. Navigation Test**

**Test the navigation links:**
1. Open http://localhost:8000
2. You should see the **Hero Section** (green banner with buttons)
3. Click **"View Dashboard"** → Dashboard should appear, hero hidden
4. Click **"Admin Console"** → Admin panel should appear
5. Click **logo** (top-left "Smart Crop Technologies") → Back to hero
6. Click nav links: **Dashboard**, **Missions**, **Analytics**, **Admin**

**Expected Result:** Smooth transitions between sections, no errors

---

### **2. NEW: AI Crop Detection Test**

**Upload and Detect:**
1. Go to **Dashboard**
2. Find **"AI Crop Detection"** section (top-left card)
3. Click the upload area (dashed border)
4. Select any crop image (JPG/PNG, under 5MB)
5. Wait 1-2 seconds for analysis
6. Verify results display:
   - Detected crop name (e.g., "Rice", "Wheat")
   - Confidence percentage (e.g., "94%")
   - Health status bar with color:
     - 🟢 Green = 80%+ health
     - 🟡 Yellow = 60-79% health
     - 🔴 Red = Below 60% health
   - Health percentage number

**Disease Detection:**
1. Upload multiple images to test variety
2. Some crops will show disease warnings
3. Verify disease section appears with:
   - ⚠️ Disease name
   - Treatment recommendations
4. Healthy crops should hide disease section

**Error Handling:**
1. Try uploading file > 5MB → Should show error notification
2. Try non-image file → Should reject
3. Verify error messages appear and auto-dismiss

**Expected Result:** 
- Image preview shows immediately
- Detection completes in 1-2 seconds
- Results are accurate and well-formatted
- Notifications appear and disappear smoothly

---

### **3. NEW: Weather Forecasting Test**

**Initial Load:**
1. Go to **Dashboard**
2. Find **"Weather Forecast"** section (top-right card)
3. Verify loading spinner appears briefly
4. Weather data loads within 1-2 seconds

**Current Weather Display:**
Verify all elements show correctly:
- 📍 Location name (e.g., "Delhi, India")
- 🌡️ Temperature with °C
- ☁️ Weather description (e.g., "Partly Cloudy")
- 🌤️ Weather icon (matches description)
- 💧 Humidity percentage
- 🌬️ Wind speed in km/h
- 👁️ Visibility in km

**5-Day Forecast:**
1. Scroll to forecast section
2. Verify 5 cards appear (Mon-Fri)
3. Each card should show:
   - Day name
   - Weather icon
   - Temperature
4. Check icons are appropriate (sun, clouds, rain, etc.)

**Farming Advice:**
1. Read the advice section at bottom
2. Verify advice is contextual:
   - Rain forecast → "postpone irrigation"
   - High temp → "ensure adequate irrigation"
   - High humidity → "monitor crops closely"
   - High wind → "avoid drone operations"
3. Advice should be clear and actionable

**Location Permission:**
1. Refresh page
2. When browser asks for location:
   - **Allow** → Should show weather for your location
   - **Deny** → Should default to Delhi, India
3. Check browser console (F12) for no errors

**Expected Result:**
- Weather loads smoothly without errors
- All data displays correctly
- Advice is relevant to weather conditions
- No console errors

---

### **4. Authentication Test**

1. Click **"Login"** button (top-right)
2. Enter any email: `test@example.com`
3. Enter any password: `password123`
4. Click **"Login"**
5. See: "Welcome back, test!" notification
6. Top-right should show: "Hello, test" and "Logout" button
7. Click **"Logout"** → Confirm → Back to login button

**Expected Result:** Login persists after page refresh

---

### **3. Field Management Test**

1. Go to **Dashboard** (click button or nav link)
2. Scroll to **"My Fields"** section
3. Click **"Add Field"** button
4. Fill in:
   - Name: `Test Field`
   - Area: `10.5`
   - Crop: `Rice`
   - Location: `28.6139, 77.2090`
5. Click **"Add Field"**
6. See: Green notification "Field added successfully!"
7. New field card appears with health bar
8. Click **trash icon** on field → Confirm → Field deleted

**Expected Result:** Fields appear/disappear instantly, stats update

---

### **4. Mission Management Test**

**Create Mission:**
1. Go to **Admin Console**
2. Click **"New Mission"** button
3. Fill in:
   - Farmer: `John Doe`
   - Area: `15`
   - Date: Select tomorrow's date
   - Crop: `Wheat`
4. Click **"Create Mission"**
5. See: "Mission created successfully!" notification
6. Mission appears at top of table

**Edit Mission:**
1. Find any mission in table
2. Click **pencil icon** (edit button)
3. Change status to `In Progress`
4. Change area to `20`
5. Click **"Update Mission"**
6. See: "Mission updated successfully!"
7. Table updates with new values

**Delete Mission:**
1. Click **trash icon** on any mission
2. Confirm deletion
3. Mission removed from table

**View Mission:**
1. Click **eye icon** on any mission
2. See popup with full mission details

**Expected Result:** All CRUD operations work smoothly

---

### **5. Export Test**

**Export CSV:**
1. In Admin Console
2. Click **"Export CSV"** button
3. File `missions-export.csv` downloads
4. Open in Excel/Notepad
5. See all mission data in CSV format

**Download Spray Map:**
1. Go to Dashboard
2. Scroll to "AI Recommendations"
3. Click **"Download Map"** button
4. PNG image downloads
5. Open image → See NDVI heatmap

**Expected Result:** Files download successfully

---

### **6. Data Persistence Test**

1. Login
2. Add 2 fields
3. Create 2 missions
4. **Refresh page (F5)**
5. All data should still be there!
6. Logout and login again
7. Data persists!

**To reset data:**
- Press F12 → Application tab → LocalStorage
- Find `smartCropData` → Delete
- Refresh page → Back to default data

**Expected Result:** Data survives refresh

---

### **7. Interactive Features Test**

**Apply Recommendations:**
1. Dashboard → AI Recommendations
2. Click **"Apply"** on Precision Spraying
3. See notification: "Precision spraying recommendation applied!"

**View Zones:**
1. Click **"View Zones"** button
2. See popup with soil zone analysis

**Schedule Scan:**
1. In "My Fields" section
2. Click **"Schedule Scan"** on any field
3. See notification

**Expected Result:** All buttons respond with feedback

---

### **8. Charts Test**

1. Go to Dashboard
2. See **"Crop Health Trends"** chart with two lines
3. Go to Admin Console
4. See **"Monthly Operations"** bar chart
5. Charts should be interactive (hover to see values)

**Expected Result:** Charts render properly, no errors

---

### **9. Responsive Design Test**

1. Resize browser window to mobile size (< 768px)
2. Navigation should adapt
3. Cards stack vertically
4. Tables scroll horizontally
5. All features still work

**Expected Result:** Mobile-friendly layout

---

### **10. Error Handling Test**

**Empty Forms:**
1. Try to create mission with empty fields
2. Should show validation errors

**Delete Confirmation:**
1. Click delete → Should ask for confirmation
2. Click Cancel → Nothing deleted

**Expected Result:** Proper validation and confirmations

---

## 🐛 Common Issues & Fixes

### **Issue: Sections not switching**
**Fix:** 
- Check browser console (F12) for errors
- Refresh page
- Clear cache (Ctrl+Shift+Delete)

### **Issue: Charts not showing**
**Fix:**
- Check internet connection (Chart.js loads from CDN)
- Wait a few seconds for CDN to load
- Refresh page

### **Issue: Data not saving**
**Fix:**
- Make sure you're logged in
- Check if browser allows LocalStorage
- Try incognito mode
- Different browser

### **Issue: Buttons not working**
**Fix:**
- Check browser console for JavaScript errors
- Make sure app-enhanced.js is loaded
- Refresh page

---

## ✅ Success Checklist

- [ ] Hero section shows on load
- [ ] Navigation links work
- [ ] Login/Logout works
- [ ] Can add fields
- [ ] Can delete fields
- [ ] Can create missions
- [ ] Can edit missions
- [ ] Can delete missions
- [ ] CSV export works
- [ ] Map download works
- [ ] Data persists after refresh
- [ ] Charts render properly
- [ ] Notifications appear
- [ ] Logo click returns to home
- [ ] Mobile responsive

---

## 🎯 Quick Test Sequence (2 minutes)

1. **Load page** → See hero ✓
2. **Click "View Dashboard"** → Dashboard appears ✓
3. **Click "Add Field"** → Add test field ✓
4. **Click logo** → Back to hero ✓
5. **Click "Admin Console"** → Admin appears ✓
6. **Click "New Mission"** → Create mission ✓
7. **Click pencil icon** → Edit mission ✓
8. **Click "Export CSV"** → Download file ✓
9. **Refresh page (F5)** → Data still there ✓
10. **All working!** ✓

---

## 📊 Browser Console Commands

Open console (F12) and try:

```javascript
// View all data
console.log(dataStore);

// View missions
console.log(dataStore.missions);

// View fields
console.log(dataStore.fields);

// Clear all data
localStorage.removeItem('smartCropData');
location.reload();

// Add test field programmatically
dataStore.addField({
    id: 'F999',
    name: 'Console Field',
    area: 99,
    crop: 'Test',
    health: 95,
    location: '0,0',
    lastScan: '2025-11-02'
});
renderFields();
```

---

## 🎉 All Tests Passed?

If everything works:
- ✅ Ready for demo!
- ✅ Ready to deploy!
- ✅ Ready for production!

If issues found:
- Check browser console
- See troubleshooting section
- Refresh and try again
