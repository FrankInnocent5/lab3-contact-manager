# Contact Manager App - Lab 3

A comprehensive Contact Management application built with React Native demonstrating mastery of core components, interactive forms, and accessibility best practices.

## Features

- ✅ Contact list with search functionality
- ✅ Add/Edit contact forms with real-time validation
- ✅ Contact details view with image support
- ✅ Favorite contacts management
- ✅ Call, message, and email integration
- ✅ Smooth animations and transitions
- ✅ Accessibility compliance
- ✅ Performance optimizations
- ✅ Persistent storage using AsyncStorage

## Prerequisites

- Node.js v22.14.0
- npm 11.6.0
- Android Studio 2025.1.3
- Android SDK (API 31 & 33)
- Git version 2.51.0

## Installation

1. **Navigate to project directory:**

   ```powershell
   cd C:\Coding\CPAN213\ContactManagerApp
   ```

2. **Install dependencies (already done during setup):**

   ```powershell
   npm install
   ```

3. **Start Metro bundler:**

   ```powershell
   npx react-native start
   ```

4. **Run on Android (in a new terminal):**
   ```powershell
   cd C:\Coding\CPAN213\ContactManagerApp
   npx react-native run-android
   ```

## Project Structure

```
ContactManagerApp/
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── ContactListItem.js
│   │       ├── CustomButton.js
│   │       ├── CustomInput.js
│   │       └── LoadingSpinner.js
│   ├── data/
│   │   └── contactsData.js
│   ├── screens/
│   │   ├── AddContact/
│   │   │   └── AddContactScreen.js
│   │   ├── ContactDetails/
│   │   │   └── ContactDetailsScreen.js
│   │   └── ContactList/
│   │       └── ContactListScreen.js
│   ├── styles/
│   │   └── globalStyles.js
│   └── utils/
│       └── ContactContext.js
├── android/
├── ios/
├── App.tsx
└── package.json
```

## Key Components

### 1. CustomInput Component

- Animated floating labels
- Icon support (left and right)
- Real-time validation
- Password visibility toggle
- Multiline support
- Accessibility compliant

### 2. ContactListItem Component

- Avatar display with fallback initials
- Favorite indicator
- Quick action buttons (call, message, favorite)
- Optimized rendering with React.memo
- Full accessibility support

### 3. Contact Context

- Centralized state management
- AsyncStorage integration
- CRUD operations for contacts
- Automatic data persistence

### 4. Navigation

- React Navigation v6
- Native Stack Navigator
- Proper screen transitions
- Parameter passing between screens

## Accessibility Features

- All interactive elements have proper accessibility labels
- Screen reader support
- Accessibility hints for complex interactions
- Proper accessibility roles
- High contrast text
- Touch target sizes meet WCAG guidelines

## Performance Optimizations

- FlatList with optimized rendering
- React.memo for list items
- useMemo for filtered/sorted data
- useCallback for event handlers
- Proper key extraction
- removeClippedSubviews enabled
- Windowing configuration

## Testing the App

1. **Add a Contact:**

   - Tap the floating "+" button
   - Fill in contact details
   - Tap "Add Contact"

2. **Search Contacts:**

   - Use the search bar at the top
   - Search by name, company, or email

3. **View Contact Details:**

   - Tap any contact in the list
   - View full contact information
   - Use quick action buttons

4. **Edit a Contact:**

   - Open contact details
   - Tap "Edit Contact"
   - Modify information
   - Tap "Update Contact"

5. **Delete a Contact:**

   - Open contact details
   - Tap "Delete Contact"
   - Confirm deletion

6. **Favorite Contacts:**
   - Tap the star icon on any contact
   - Favorites appear at the top of the list

## Submission Instructions

### 1. Prepare Screenshots

Take screenshots of:

- Contact list screen (with search)
- Add contact form
- Contact details view
- Edit contact form
- Empty state
- Favorite contacts

### 2. Create Lab Report

Include in your report:

- Screenshots of all app screens
- Code snippets highlighting key implementations
- Accessibility testing results
- Performance optimization explanations
- Challenges faced and solutions
- Time spent on each section

### 3. GitHub Repository Setup

```powershell
# Initialize Git (if not already done)
cd C:\Coding\CPAN213\ContactManagerApp
git init

# Create a new branch for submission
git checkout -b blackboxai/lab3-contact-manager

# Add all files
git add .

# Commit changes
git commit -m "Complete Lab 3: Contact Manager App with all features"

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/ContactManagerApp.git

# Push to GitHub
git push -u origin blackboxai/lab3-contact-manager
```

### 4. Create Pull Request

1. Go to your GitHub repository
2. Click "Compare & pull request"
3. Add description with:
   - Features implemented
   - Technologies used
   - Any additional notes
4. Submit the pull request

### 5. Submit to LMS

Upload to course LMS:

- Lab report PDF
- GitHub repository link
- Screenshots folder
- Any additional documentation

## Technologies Used

- React Native 0.82.0
- React Navigation 6.x
- AsyncStorage
- React Native Vector Icons
- TypeScript

## Common Issues and Solutions

### Issue: Metro bundler not starting

**Solution:**

```powershell
npx react-native start --reset-cache
```

### Issue: Android build fails

**Solution:**

```powershell
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Issue: Icons not showing

**Solution:** Make sure you've added the vector icons configuration to `android/app/build.gradle` and rebuilt the app.

## Student Information

- **Course:** CPAN 213 - Cross-Platform Mobile Application Development
- **Lab:** Lab 3 - Building Interactive UI with Core Components
- **Instructor:** Horia Humaila
- **Due Date:** October 8, 2025

## License

This project is created for educational purposes as part of CPAN 213 coursework.
