# 📱 Mobile App APK Build Guide

Complete guide to build an APK file for the Ealop Real Estate mobile app.

---

## 🎯 Two Methods Available

### Method 1: EAS Build (Recommended) ⭐
- ✅ Professional build service by Expo
- ✅ Cloud-based (no Android Studio needed)
- ✅ Free tier available
- ⏱️ Build time: ~15-20 minutes

### Method 2: Local Build
- ⚠️ Requires Android Studio
- ⚠️ Complex setup
- ✅ Faster for repeated builds
- ⏱️ Setup time: ~1-2 hours

**We'll use Method 1 (EAS Build) - much easier!**

---

## 📋 Prerequisites

1. **Expo Account** (free)
   - Sign up at https://expo.dev
   
2. **EAS CLI installed**
   ```bash
   npm install -g eas-cli
   ```

3. **Project ready**
   - Mobile app should be working locally

---

## 🚀 Step-by-Step: Build APK with EAS

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Login to Expo

```bash
cd "C:\Users\tuktukrentalkandy\Desktop\Ealop Real Estate\website\mobile"
eas login
```

Enter your Expo credentials.

### Step 3: Configure Project

```bash
eas build:configure
```

This creates `eas.json` file automatically.

### Step 4: Update API URL (Important!)

Before building, update the API URL to use your production backend:

**Edit:** `mobile/src/services/api.js`

```javascript
// For testing locally:
const API_URL = 'http://YOUR_LOCAL_IP:5000';

// For production (after deploying backend):
// const API_URL = 'https://your-backend.railway.app';
```

**To find your local IP:**
```bash
ipconfig
# Look for "IPv4 Address" (e.g., 192.168.1.100)
```

### Step 5: Build APK

```bash
eas build --platform android --profile preview
```

**What happens:**
1. Code uploaded to Expo servers
2. APK built in the cloud
3. Download link provided

⏱️ **Wait:** 15-20 minutes for build to complete

### Step 6: Download APK

After build completes, you'll get:
- 🔗 Download link in terminal
- 📧 Email with download link
- 🌐 Build page on expo.dev

Click the link to download the APK file!

### Step 7: Install on Android Phone

**Option A: Direct Install**
1. Transfer APK to phone (USB, Google Drive, etc.)
2. Open APK file on phone
3. Allow "Install from Unknown Sources"
4. Install!

**Option B: Share Link**
1. Share download link with others
2. They download and install
3. Must allow unknown sources

---

## ⚙️ Build Profiles Explained

### Preview Build (Recommended for Testing)
```bash
eas build --platform android --profile preview
```
- ✅ Fast build
- ✅ Installable APK
- ✅ Good for testing
- ⚠️ Not for Google Play Store

### Production Build (For Play Store)
```bash
eas build --platform android --profile production
```
- ✅ Optimized
- ✅ Signed for Play Store
- ⚠️ Requires keystore setup

---

## 📁 EAS Configuration File

After running `eas build:configure`, you'll have `eas.json`:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

---

## 🔧 Advanced: Custom Build Configuration

### Update app.json Before Building

Edit `mobile/app.json`:

```json
{
  "expo": {
    "name": "Ealop Real Estate",
    "slug": "ealop-real-estate",
    "version": "1.0.0",
    "android": {
      "package": "com.ealop.realestate",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#0a0a0f"
      },
      "permissions": [
        "INTERNET",
        "ACCESS_NETWORK_STATE"
      ]
    }
  }
}
```

**Important fields:**
- `package` - Unique identifier (reverse domain)
- `versionCode` - Increment for each update
- `version` - User-facing version

---

## 🎨 Custom App Icon (Optional)

### Create Icons

Required sizes:
- `icon.png` - 1024x1024 (square)
- `adaptive-icon.png` - 1024x1024 (Android)

Place in `mobile/assets/` folder.

### Update app.json

```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#6366f1"
      }
    }
  }
}
```

---

## 🐛 Troubleshooting

### Error: "Not logged in"
```bash
eas login
```

### Error: "Project not configured"
```bash
eas build:configure
```

### Error: "Build failed"
- Check `app.json` syntax
- Verify all dependencies installed
- Check build logs on expo.dev

### APK won't install on phone
- Enable "Unknown Sources" in Settings
- Check Android version (minimum 5.0)
- Uninstall old version first

---

## 💰 EAS Build Pricing

### Free Tier
- ✅ 30 builds per month
- ✅ Priority builds
- ✅ Unlimited collaborators

**Perfect for this project!**

### Paid Plans
Only needed for high-volume professional use.

---

## 🔄 Update Process

When you make changes to the app:

### Option 1: OTA Updates (Instant!)
```bash
eas update
```
- ⚡ Users get updates instantly
- ✅ No need to rebuild APK
- ✅ Works for JS/React changes

### Option 2: New APK Build
```bash
# Increment version in app.json
# Then rebuild
eas build --platform android --profile preview
```
- 📱 Required for native changes
- 📦 Full app rebuild

---

## 📱 Testing the APK

### Before Sharing:

1. **Test on your phone first**
   - Install APK
   - Test all features
   - Check API connectivity
   - Verify images load

2. **Test on different Android versions**
   - Android 10+
   - Different screen sizes

3. **Network Testing**
   - WiFi
   - Mobile data
   - Offline behavior

---

## 🚀 Quick Start Commands

```bash
# 1. Install EAS CLI (one time)
npm install -g eas-cli

# 2. Navigate to mobile folder
cd "C:\Users\tuktukrentalkandy\Desktop\Ealop Real Estate\website\mobile"

# 3. Login
eas login

# 4. Configure (one time)
eas build:configure

# 5. Build APK
eas build --platform android --profile preview

# 6. Wait for build to complete (~15-20 min)

# 7. Download APK from link provided

# 8. Install on Android phone!
```

---

## 📊 Build Status

Check build status:
- 🌐 https://expo.dev/accounts/YOUR_USERNAME/projects/ealop-real-estate/builds
- 📧 Email notifications
- 💻 Terminal output

---

## ✅ Checklist Before Building

- [ ] API URL updated in `api.js`
- [ ] App name set in `app.json`
- [ ] Package name set (e.g., `com.ealop.realestate`)
- [ ] Version number set
- [ ] Icons added (optional)
- [ ] EAS CLI installed
- [ ] Logged into Expo account
- [ ] Project configured (`eas.json` exists)

---

## 🎉 Success!

After following this guide, you'll have:
- 📱 Installable APK file
- 🔗 Shareable download link
- 📲 Working mobile app on Android

**Share with:** Family, friends, clients, testers!

---

## 📞 Need Help?

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [Troubleshooting Guide](https://docs.expo.dev/build/troubleshooting/)

---

**Ready to build?** Follow the Quick Start Commands above! 🚀
