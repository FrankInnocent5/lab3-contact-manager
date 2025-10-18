# Quick Reference Card

## Running the App

### Start Metro (Terminal 1)

```powershell
cd C:\Coding\CPAN213\ContactManagerApp
npx react-native start
```

### Run on Android (Terminal 2)

```powershell
cd C:\Coding\CPAN213\ContactManagerApp
npx react-native run-android
```

---

## Common Commands

### Reload App

Press `r` in Metro terminal

### Open Dev Menu

Press `Ctrl + M` in emulator

### Clear Cache

```powershell
npx react-native start --reset-cache
```

### Clean Build

```powershell
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

### Check Devices

```powershell
adb devices
```

### View Logs

```powershell
adb logcat | findstr "ReactNative"
```

---

## Taking Screenshots

### Emulator

Click camera icon in toolbar

### ADB Command

```powershell
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png ./screenshots/
```

---

## Troubleshooting

### Metro Won't Start

```powershell
npx react-native start --reset-cache
```

### Build Fails

```powershell
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

### No Devices

1. Open Android Studio
2. Start emulator
3. Wait for boot
4. Run `adb devices`

### Icons Missing

```powershell
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

---

## Key Files

### Styles

`src/styles/globalStyles.js`

### Data

`src/data/contactsData.js`

### Context

`src/utils/ContactContext.js`

### Screens

- `src/screens/ContactList/ContactListScreen.js`
- `src/screens/AddContact/AddContactScreen.js`
- `src/screens/ContactDetails/ContactDetailsScreen.js`

### Components

- `src/components/common/CustomInput.js`
- `src/components/common/CustomButton.js`
- `src/components/common/ContactListItem.js`
- `src/components/common/LoadingSpinner.js`

### Navigation

`App.tsx`

---

## Testing Checklist

- [ ] App launches
- [ ] 3 contacts visible
- [ ] Search works
- [ ] Add contact works
- [ ] Edit contact works
- [ ] Delete contact works
- [ ] Favorites work
- [ ] Call/Message/Email work
- [ ] Data persists

---

## Submission Files

### Required

1. Lab report PDF
2. Screenshots ZIP
3. GitHub link
4. README.md

### GitHub Commands

```powershell
git init
git checkout -b blackboxai/lab3-contact-manager
git add .
git commit -m "Complete Lab 3"
git remote add origin [YOUR_REPO_URL]
git push -u origin blackboxai/lab3-contact-manager
```

---

## 🎯 Key Features

1. ✅ Contact list with search
2. ✅ Add/Edit/Delete contacts
3. ✅ Favorite management
4. ✅ Call/Message/Email
5. ✅ Data persistence
6. ✅ Accessibility
7. ✅ Performance optimized

---

## 📊 Time Breakdown

- Setup: 20 min
- Data: 25 min
- Components: 45 min
- Screens: 135 min
- Navigation: 15 min
- Testing: 40 min
- **Total: ~4h 40min**

---

## 🆘 Help

### Documentation

- README.md - Overview
- QUICK_START.md - Running
- SUBMISSION_GUIDE.md - Submission
- CODE_CORRECTIONS.md - Fixes

### Contact

horia.humaila@humber.ca

---

## 📅 Important Dates

**Due:** October 8, 2025 (11:59 PM)

---

## 💡 Pro Tips

1. Keep Metro running
2. Test early and often
3. Take screenshots as you go
4. Commit frequently
5. Read error messages
6. Use Dev Menu (Ctrl+M)
7. Check Metro terminal
8. Save your work!

---

**Quick Access:**

- Metro: Terminal 1 (keep open)
- Build: Terminal 2 (run once)
- Dev Menu: Ctrl + M
- Reload: Press 'r'
- Logs: `adb logcat`

---

_Keep this card handy while working on the lab!_
