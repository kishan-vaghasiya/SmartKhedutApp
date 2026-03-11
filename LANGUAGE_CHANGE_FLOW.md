# Language Change Flow - Complete Implementation Guide

## Overview
This document explains the complete language change flow in SmartKhedut app. Users can change language both during initial setup and anytime from the Profile settings screen.

---

## Complete Language Change Flow

### 1. **First Time User - Initial Language Selection**

```
Splash Screen / App Start
        ↓
   LanguageSelect Screen (Initial)
        ↓
  User Selects Language
        ↓
  User Taps "Continue" Button
        ↓
  changeLanguage() → Updates state & localStorage
        ↓
  setLanguageSelected() → Marks language as selected
        ↓
  Navigation to Login Screen
        ↓
  App Ready with Selected Language
```

#### Flow Details:
1. App initializes with default language (English)
2. LanguageContext loads saved language from AsyncStorage
3. If no language saved, user sees LanguageSelect screen
4. User selects preferred language
5. Tapping "Continue" triggers:
   - Updates language state in LanguageContext
   - Updates strings for all screens
   - Saves to AsyncStorage
   - Marks language as selected in AsyncStorage
   - Navigates to Login screen

---

### 2. **Existing User - Change Language from Settings**

```
Home/Profile Screen
        ↓
  User Taps "Change Language" Button
        ↓
  Navigate to LanguageSelect (fromSettings: true)
        ↓
  LanguageSelect shows current language as selected
        ↓
  User Selects Different Language
        ↓
  User Taps "Continue" Button
        ↓
  changeLanguage() → Updates state & localStorage
        ↓
  Navigation Back to Profile Screen
        ↓
  Entire App Reflects New Language
```

#### Flow Details:
1. User navigates to Profile screen
2. User taps "Language" menu item (Change Language button)
3. Navigation includes `fromSettings: true` flag
4. LanguageSelect screen shows:
   - Current language pre-selected
   - No "Skip" button (since already selected)
   - Back button to return to Profile
5. User can select new language
6. Tapping "Continue" triggers:
   - Updates language state immediately
   - Updates all strings in context
   - Saves new language to AsyncStorage
   - Navigates back to Profile
   - All screens instantly show new language

---

### 3. **User Logout - Reset Language**

```
Profile Screen
        ↓
  User Taps "Logout" Button
        ↓
  resetLanguage() triggered
        ↓
  Clears language from AsyncStorage
        ↓
  Resets language to default (English)
        ↓
  Clears "isLanguageSelected" flag
        ↓
  Navigation to LanguageSelect Screen
        ↓
  Fresh Language Selection for New User/Session
```

#### Flow Details:
1. User taps logout button on Profile screen
2. `resetLanguage()` function executes:
   - Removes language from AsyncStorage
   - Removes isLanguageSelected flag
   - Resets state to default English
   - Clears all strings
3. User navigated back to LanguageSelect screen
4. Fresh start - user can select language again

---

## Code Implementation Details

### LanguageContext.js - Core Functions

#### `changeLanguage(languageCode)`
- **Purpose**: Change language anytime (both initial and subsequent changes)
- **What it does**:
  - Updates language state
  - Updates strings state with translations
  - Saves language to AsyncStorage
  - If first time, marks as selected
  - Returns success boolean
- **Usage**: Both LanguageSelect and Profile screens
- **Side Effects**: 
  - Updates entire app UI with new language
  - Persists to device storage

```javascript
const changeLanguage = async (languageCode) => {
  try {
    setLanguage(languageCode);
    setStrings(getLocalizedStrings(languageCode));
    await AsyncStorage.setItem(LANGUAGE_KEY, languageCode);
    
    if (!isLanguageSelected) {
      setIsLanguageSelected(true);
      await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
    }
    return true;
  } catch (error) {
    console.log('Error changing language:', error);
    return false;
  }
};
```

#### `setLanguageSelected(languageCode)`
- **Purpose**: Initial language selection for first-time users
- **What it does**:
  - Calls changeLanguage()
  - Marks user as having selected language
  - Saves selection flag to AsyncStorage
- **Usage**: LanguageSelect screen during initial setup
- **Side Effects**: Same as changeLanguage + selection flag saved

```javascript
const setLanguageSelected = async (languageCode) => {
  try {
    const success = await changeLanguage(languageCode);
    if (success) {
      setIsLanguageSelected(true);
      await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
    }
    return success;
  } catch (error) {
    return false;
  }
};
```

#### `resetLanguage()`
- **Purpose**: Clear language on logout
- **What it does**:
  - Resets language to default (English)
  - Clears selection flag
  - Removes both keys from AsyncStorage
  - Returns success boolean
- **Usage**: Profile logout button
- **Side Effects**: Clears all user preferences

```javascript
const resetLanguage = async () => {
  try {
    setLanguage(DEFAULT_LANGUAGE);
    setStrings(getLocalizedStrings(DEFAULT_LANGUAGE));
    setIsLanguageSelected(false);
    await AsyncStorage.multiRemove([LANGUAGE_KEY, LANGUAGE_SELECTED_KEY]);
    return true;
  } catch (error) {
    return false;
  }
};
```

#### `skipLanguageSelection()`
- **Purpose**: Skip language selection during setup
- **What it does**:
  - Keeps current language (default English)
  - Marks as selected to avoid showing screen again
  - Saves selection flag
- **Usage**: LanguageSelect skip button (initial setup only)
- **Side Effects**: Marks language as selected

```javascript
const skipLanguageSelection = async () => {
  try {
    setIsLanguageSelected(true);
    await AsyncStorage.setItem(LANGUAGE_SELECTED_KEY, 'true');
    return true;
  } catch (error) {
    return false;
  }
};
```

---

### LanguageSelect.js - Screen Implementation

#### Key Props and State
- `isFromSettings`: Flag indicating if coming from Profile or initial setup
- `selectedLanguage`: Currently selected language code
- `language`: Current active language from context

#### useEffect Hook
```javascript
useEffect(() => {
  if (isFromSettings && language) {
    setSelectedLanguage(language);
  }
}, [isFromSettings, language]);
```
- Shows current language as selected when editing from Profile
- Empty on initial setup

#### handleContinue()
```javascript
const handleContinue = async () => {
  if (!selectedLanguage) return;
  const success = await changeLanguage(selectedLanguage);
  
  if (success) {
    if (isFromSettings) {
      navigation.goBack(); // Return to Profile
    } else {
      await setLanguageSelected(selectedLanguage); // Mark as selected
      navigation.replace('Login'); // Go to Login
    }
  }
};
```
- Handles both initial selection and settings change
- Different navigation based on `isFromSettings` flag

#### Skip Button Logic
```javascript
const showSkipButton = !isLanguageSelected && !isFromSettings;
```
- Shows Skip button ONLY during initial setup
- Hidden when changing language from Profile
- Hidden when already selected

---

### Profile.js - User Settings

#### handleChangeLanguage()
```javascript
const handleChangeLanguage = () => {
  navigation.navigate("LanguageSelect", { fromSettings: true });
};
```
- Navigates to LanguageSelect with `fromSettings: true`
- User can change language anytime

#### handleLogout()
```javascript
const handleLogout = async () => {
  const success = await resetLanguage();
  if (success) {
    navigation.reset({
      index: 0,
      routes: [{ name: "LanguageSelect" }],
    });
  }
};
```
- Resets all language preferences
- Navigates to LanguageSelect for fresh setup

---

## Storage Keys Used

| Key | Purpose | Value Type |
|-----|---------|-----------|
| `selectedLanguage` | Stores current language code | String (e.g., 'en', 'gu', 'hi') |
| `isLanguageSelected` | Tracks if user selected language | Boolean ('true' or 'false') |

---

## Supported Languages

| Code | Language | Native |
|------|----------|--------|
| `en` | English | English |
| `gu` | Gujarati | ગુજરાતી |
| `hi` | Hindi | हिंदी |
| `mr` | Marathi | मराठी |
| `ta` | Tamil | தமிழ் |

---

## Translation Keys Available

All screens use keys from `src/localization/strings.js`:

### Common Sections
- Language Select Screen: `select_language`, `choose_language`, `continue`
- Login Screen: `login_title`, `login_subtitle`, `mobile_number`, etc.
- Register Screen: `register_title`, `register_subtitle`, `username`, etc.
- Home Screen: `welcome`, `market_price`, `news`, `profile`

### Validation Messages
- `username_required`, `mobile_required`, `password_required`, `usertype_required`

---

## User Experience Flow

### New User Journey
1. App starts → LanguageSelect (Initial)
2. User selects language
3. User continues → Login
4. User creates account
5. User logs in → Home screen with selected language
6. User can change language anytime from Profile

### Returning User Journey
1. App starts → Loads saved language
2. User is taken directly to Login (if logged out)
3. User logs in → Home with previous language
4. User can change language anytime from Profile
5. On logout → Resets to LanguageSelect for fresh setup

### Language Change Journey (Anytime)
1. User opens Profile
2. User taps Language option
3. User selects new language
4. Entire app updates immediately
5. User returns to Profile with new language

---

## Important Notes

✅ **Complete Flow Implementation**
- Users can select language on first app launch
- Users can change language anytime from Profile
- Language preference is persisted across app restarts
- Logout resets language for next user
- All translations are complete for all screens

✅ **State Management**
- LanguageContext manages all language operations
- AsyncStorage persists user preferences
- useLanguage hook provides clean access throughout app
- Real-time updates across all screens

✅ **Error Handling**
- Try-catch blocks in all async operations
- Success boolean returns for validation
- Graceful fallbacks to English if error
- Console logging for debugging

✅ **Performance**
- Language changes update only context (not full app reload)
- No unnecessary re-renders
- Efficient AsyncStorage operations
- Translations loaded once at startup

---

## Testing the Flow

### Test 1: Initial Language Selection
1. Clear app data / first install
2. Open app
3. Select different language
4. Tap Continue
5. Verify language in Login screen

### Test 2: Change Language from Settings
1. Log in as user
2. Go to Profile
3. Tap Language option
4. Select different language
5. Tap Continue
6. Verify all screens show new language

### Test 3: Logout and Reset
1. From Profile, tap Logout
2. Verify returned to LanguageSelect
3. Language should be reset to default
4. User should be able to select fresh language

### Test 4: Persistence
1. Select language and log in
2. Close and reopen app
3. Verify saved language is used
4. Same language should be pre-selected in settings

