# Quick Start Guide - Contact Manager App

## 🚀 Running the App

### Prerequisites Check

Before running the app, ensure you have:

- ✅ Android Studio installed and configured
- ✅ Android emulator running OR physical device connected
- ✅ Node.js and npm installed

### Step 1: Check Android Emulator

```powershell
# Check if emulator is running
adb devices
```

If no devices are listed, start your Android emulator from Android Studio.

### Step 2: Start Metro Bundler

Open a PowerShell terminal and run:

```powershell
cd C:\Coding\CPAN213\ContactManagerApp
npx react-native start
```

Keep this terminal open. You should see:

```
Welcome to Metro!
Fast - Scalable - Integrated

To reload the app press "r"
To open developer menu press "d"
```

### Step 3: Run the App on Android

Open a **NEW** PowerShell terminal (keep Metro running) and run:

```powershell
cd C:\Coding\CPAN213\ContactManagerApp
npx react-native run-android
```

The app will build and install on your emulator/device. This may take a few minutes the first time.

### Step 4: Verify Installation

Once the app launches, you should see:

1. A "Contacts" header at the top
2. A search bar
3. Three sample contacts (John Doe, Jane Smith, Mike Johnson)
4. A blue floating "+" button at the bottom right

## 🧪 Testing the App

### Test 1: View Contacts

- ✅ You should see 3 sample contacts
- ✅ Each contact shows name, company, and phone
- ✅ John Doe should have a star (favorite)

### Test 2: Search Functionality

1. Tap the search bar
2. Type "Jane"
3. ✅ Only Jane Smith should appear
4. Clear the search

### Test 3: Add New Contact

1. Tap the blue "+" button
2. Fill in the form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Phone: +1-555-000-0000
   - Company: Test Company
   - Notes: This is a test contact
3. Tap "Add Contact"
4. ✅ You should see a success message
5. ✅ The new contact appears in the list

### Test 4: View Contact Details

1. Tap on any contact
2. ✅ You should see full contact information
3. ✅ Action buttons (Call, Message, Email) are visible
4. ✅ Edit and Delete buttons at the bottom

### Test 5: Edit Contact

1. From contact details, tap "Edit Contact"
2. Change the company name
3. Tap "Update Contact"
4. ✅ Changes should be saved
5. ✅ Updated info appears in the list

### Test 6: Favorite Toggle

1. Tap the star icon on any contact
2. ✅ Star should fill/unfill
3. ✅ Favorite contacts appear at the top of the list

### Test 7: Delete Contact

1. Open a contact's details
2. Tap "Delete Contact"
3. Confirm deletion
4. ✅ Contact is removed from the list

### Test 8: Data Persistence

1. Close the app completely
2. Reopen the app
3. ✅ All your contacts should still be there

## 🔧 Troubleshooting

### Issue: "Command not found: npx"

**Solution:**

```powershell
npm install -g npx
```

### Issue: "Unable to load script"

**Solution:**

```powershell
# Clear Metro cache
npx react-native start --reset-cache
```

### Issue: "Build failed"

**Solution:**

```powershell
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

### Issue: "No devices found"

**Solution:**

1. Open Android Studio
2. Go to Tools > Device Manager
3. Start your emulator
4. Wait for it to fully boot
5. Run `adb devices` to verify

### Issue: Icons not showing

**Solution:**

```powershell
# Rebuild the app
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

### Issue: "Port 8081 already in use"

**Solution:**

```powershell
# Kill the process using port 8081
npx react-native start --port 8082
```

Then in another terminal:

```powershell
npx react-native run-android --port 8082
```

## 📱 Developer Menu

To open the developer menu:

- **On Emulator:** Press `Ctrl + M` (Windows) or `Cmd + M` (Mac)
- **On Device:** Shake the device

Developer menu options:

- **Reload:** Refresh the app
- **Debug:** Open Chrome DevTools
- **Enable Hot Reloading:** Auto-reload on file changes
- **Enable Fast Refresh:** Preserve state on reload

## 🎨 Making Changes

### To modify the app:

1. Edit any file in the `src/` directory
2. Save the file
3. The app will automatically reload (if Fast Refresh is enabled)
4. If it doesn't reload, press `r` in the Metro terminal

### Common files to edit:

- **Colors/Styles:** `src/styles/globalStyles.js`
- **Sample Data:** `src/data/contactsData.js`
- **Contact List:** `src/screens/ContactList/ContactListScreen.js`
- **Add Contact Form:** `src/screens/AddContact/AddContactScreen.js`
- **Contact Details:** `src/screens/ContactDetails/ContactDetailsScreen.js`

## 📸 Taking Screenshots

### On Android Emulator:

1. Click the camera icon in the emulator toolbar
2. Screenshots are saved to: `C:\Users\YourUsername\Pictures\Screenshots`

### Using ADB:

```powershell
# Take screenshot
adb shell screencap -p /sdcard/screenshot.png

# Pull to computer
adb pull /sdcard/screenshot.png C:\Coding\CPAN213\ContactManagerApp\screenshots\
```

## 🔄 Resetting the App

### To reset all data:

1. Open the app
2. Open Developer Menu (Ctrl + M)
3. Select "Debug"
4. In Chrome DevTools Console, run:

```javascript
AsyncStorage.clear();
```

5. Reload the app

### To completely reinstall:

```powershell
# Uninstall from device
adb uninstall com.contactmanagerapp

# Reinstall
npx react-native run-android
```

## 📊 Performance Monitoring

### Check app performance:

1. Open Developer Menu
2. Select "Show Perf Monitor"
3. Monitor:
   - JS frame rate (should be ~60 FPS)
   - UI frame rate (should be ~60 FPS)
   - Memory usage

## 🐛 Debugging

### View logs:

```powershell
# View all logs
adb logcat

# Filter React Native logs
adb logcat | findstr "ReactNative"

# Clear logs
adb logcat -c
```

### Common log messages:

- ✅ "Running application" - App started successfully
- ⚠️ "Warning: ..." - Non-critical warnings
- ❌ "Error: ..." - Critical errors that need fixing

## ✅ Pre-Submission Checklist

Before submitting, verify:

- [ ] App runs without crashes
- [ ] All features work correctly
- [ ] Search functionality works
- [ ] Add/Edit/Delete operations work
- [ ] Favorites toggle works
- [ ] Data persists after app restart
- [ ] No console errors
- [ ] Screenshots taken
- [ ] Code is clean and commented

## 🎓 Learning Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Vector Icons](https://github.com/oblador/react-native-vector-icons)

## 💡 Tips

1. **Save frequently** - Metro will auto-reload
2. **Use console.log()** for debugging
3. **Check Metro terminal** for errors
4. **Keep emulator running** while developing
5. **Test on real device** if possible
6. **Take screenshots early** in case of issues

## 🆘 Getting Help

If you're stuck:

1. Check this guide first
2. Review the README.md
3. Check the SUBMISSION_GUIDE.md
4. Review error messages carefully
5. Search the error on Google/Stack Overflow
6. Contact instructor: horia.humaila@humber.ca

---

**Ready to start?** Follow Step 1 above! 🚀
