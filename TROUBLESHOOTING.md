# Troubleshooting Guide - Admin & Analytics Issues

## 🐛 Common Issues & Solutions

### Issue: "Admin section buttons not clickable"

**Symptoms:**
- Can navigate to Admin section
- Section is visible
- But buttons don't respond to clicks
- Export CSV doesn't work
- New Mission button doesn't work

**Possible Causes:**

1. **JavaScript not loaded**
2. **Functions not defined**
3. **Modal elements missing**
4. **Z-index issues (buttons behind something)**

---

## 🔍 Diagnostic Steps

### Step 1: Open Browser Console
```
Press F12
Go to Console tab
Look for errors (red text)
```

### Step 2: Test if functions exist
```javascript
// In console, type:
typeof exportMissionsCSV
// Should return: "function"

typeof showNewMissionModal
// Should return: "function"

typeof dataStore
// Should return: "object"
```

### Step 3: Test functions manually
```javascript
// Try calling directly:
exportMissionsCSV()
// Should download CSV or show notification

showNewMissionModal()
// Should show modal

console.log(dataStore.missions)
// Should show array of missions
```

### Step 4: Check if section is visible
```javascript
// Check admin section:
const admin = document.getElementById('admin');
console.log('Admin section:', admin);
console.log('Is hidden:', admin.classList.contains('hidden'));
// Should be false when viewing admin
```

### Step 5: Check if buttons exist
```javascript
// Find all buttons in admin section:
const buttons = document.querySelectorAll('#admin button');
console.log('Buttons found:', buttons.length);
buttons.forEach((btn, i) => {
    console.log(`Button ${i}:`, btn.textContent, btn.onclick);
});
```

---

## ✅ Quick Fixes

### Fix 1: Hard Refresh
```
Press Ctrl + Shift + R (Windows)
or
Cmd + Shift + R (Mac)
```

### Fix 2: Clear Cache
```
1. Press Ctrl + Shift + Delete
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh page
```

### Fix 3: Check Script Loading
```html
<!-- Make sure this is at bottom of index.html -->
<script src="app-enhanced.js"></script>

<!-- NOT app.js -->
```

### Fix 4: Verify Modal Exists
```javascript
// Check if modal elements exist:
console.log('New Mission Modal:', document.getElementById('newMissionModal'));
console.log('Edit Mission Modal:', document.getElementById('editMissionModal'));
console.log('Login Modal:', document.getElementById('loginModal'));
```

---

## 🔧 Manual Testing

### Test Export CSV:
```
1. Go to Admin Console
2. Open browser console (F12)
3. Type: exportMissionsCSV()
4. Press Enter
5. Should download CSV file
```

### Test New Mission Modal:
```
1. Open console
2. Type: showNewMissionModal()
3. Press Enter
4. Modal should appear
```

### Test Section Visibility:
```
1. Open console
2. Type: showSection('admin')
3. Admin section should appear
4. Type: showSection('dashboard')
5. Dashboard should appear
```

---

## 🚨 Error Messages & Solutions

### Error: "exportMissionsCSV is not defined"
**Solution:** Script not loaded properly
```
1. Check index.html has: <script src="app-enhanced.js"></script>
2. Check file exists in same folder
3. Hard refresh (Ctrl + Shift + R)
```

### Error: "Cannot read property 'missions' of undefined"
**Solution:** DataStore not initialized
```
1. Refresh page
2. Check console for initialization errors
3. Clear localStorage and refresh
```

### Error: "Modal not found"
**Solution:** Modal HTML missing
```
1. Check index.html has all modal divs
2. Search for: id="newMissionModal"
3. Verify it's not commented out
```

---

## 🎯 Step-by-Step Admin Test

### Complete Test Sequence:

1. **Load Page**
   ```
   - Open http://localhost:8000
   - Press F12 (open console)
   - Look for: "App initialized successfully"
   ```

2. **Navigate to Admin**
   ```
   - Click "Admin Console" button
   - Console should show: "Showing section: admin"
   - Console should show: "Section shown: admin"
   ```

3. **Test Export Button**
   ```
   - Click "Export CSV" button
   - Console should show: "exportMissionsCSV called"
   - Console should show: "Missions count: 5"
   - Console should show: "CSV generated, downloading..."
   - File should download
   ```

4. **Test New Mission Button**
   ```
   - Click "New Mission" button
   - Console should show: "showNewMissionModal called"
   - Console should show: "Modal found, showing..."
   - Modal should appear
   ```

5. **Test Table Interactions**
   ```
   - Click eye icon on mission
   - Should show alert with details
   - Click pencil icon
   - Should open edit modal
   - Click trash icon
   - Should ask for confirmation
   ```

---

## 🔍 Advanced Debugging

### Check Event Listeners:
```javascript
// Get export button:
const exportBtn = document.querySelector('button[onclick="exportMissionsCSV()"]');
console.log('Export button:', exportBtn);
console.log('onclick:', exportBtn ? exportBtn.onclick : 'not found');
```

### Check Z-Index Issues:
```javascript
// Check if something is covering buttons:
const admin = document.getElementById('admin');
console.log('Z-index:', window.getComputedStyle(admin).zIndex);
console.log('Position:', window.getComputedStyle(admin).position);
```

### Force Show Section:
```javascript
// Manually show admin section:
document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
document.getElementById('admin').classList.remove('hidden');
document.getElementById('heroSection').classList.add('hidden');
```

---

## 📝 Checklist Before Reporting Bug

- [ ] Hard refreshed browser (Ctrl + Shift + R)
- [ ] Cleared cache
- [ ] Checked browser console for errors
- [ ] Tested in different browser (Chrome, Firefox, Edge)
- [ ] Verified app-enhanced.js is loaded
- [ ] Tested functions manually in console
- [ ] Checked if modals exist in HTML
- [ ] Verified section is actually visible (not hidden)
- [ ] Tried incognito/private mode

---

## 🆘 Still Not Working?

### Create Debug Report:

1. Open console (F12)
2. Run this code:
```javascript
const report = {
    userAgent: navigator.userAgent,
    sections: {},
    functions: {},
    modals: {}
};

// Check sections
['dashboard', 'admin'].forEach(id => {
    const el = document.getElementById(id);
    report.sections[id] = {
        exists: !!el,
        hidden: el ? el.classList.contains('hidden') : null
    };
});

// Check functions
['exportMissionsCSV', 'showNewMissionModal', 'showSection'].forEach(fn => {
    report.functions[fn] = typeof window[fn];
});

// Check modals
['newMissionModal', 'editMissionModal', 'loginModal'].forEach(id => {
    report.modals[id] = !!document.getElementById(id);
});

// Check data
report.dataStore = {
    exists: typeof dataStore !== 'undefined',
    missionsCount: typeof dataStore !== 'undefined' ? dataStore.missions.length : 0
};

console.log(JSON.stringify(report, null, 2));
```

3. Copy the output
4. Share for debugging

---

## ✨ Expected Behavior

### When Admin Section Works Correctly:

1. **Navigation**
   - Click "Admin Console" → Section appears
   - Hero section hides
   - Admin content visible

2. **Export CSV**
   - Click button → Notification appears
   - CSV file downloads
   - Contains all mission data

3. **New Mission**
   - Click button → Modal opens
   - Fill form → Submit
   - Mission appears in table
   - Notification shows success

4. **Edit Mission**
   - Click pencil → Edit modal opens
   - Pre-filled with current data
   - Update → Changes reflect in table

5. **Delete Mission**
   - Click trash → Confirmation dialog
   - Confirm → Mission removed
   - Table updates

6. **Charts**
   - Operations chart shows bars
   - Hover shows values
   - Responsive to window size

---

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Console shows no errors
- ✅ Buttons respond to clicks
- ✅ Modals open/close
- ✅ CSV downloads
- ✅ Table updates in real-time
- ✅ Notifications appear
- ✅ Charts render properly

---

**If you've tried everything and it still doesn't work, the debug.html and test-simple.html files can help isolate the issue!**
