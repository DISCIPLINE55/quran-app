# Ass-haabul-Qur'an - Islamic Learning App

A comprehensive React Native mobile application for Islamic learning, featuring Quran reading, prayer times, duas, hadith collection, and online courses.

## 🌟 Features

### Core Features
- **📖 Quran Reader**: Complete Quran with multiple reciters and translations
- **🤲 Daily Duas**: Collection of authentic duas with Arabic, transliteration, and translations
- **📚 Hadith Collection**: 40+ authentic hadiths with proper references
- **🎓 Islamic Courses**: Structured learning courses on Tajweed, Tafseer, and more
- **🕌 Prayer Times**: Accurate prayer times based on location
- **🧭 Qibla Direction**: Precise Qibla direction finder
- **🌙 Dark/Light Mode**: Beautiful themes for day and night usage
- **📱 Offline Support**: Many features work offline
- **🔔 Smart Notifications**: Prayer time and daily dua reminders

### User Experience
- **Professional UI/UX**: Modern, clean, and intuitive interface
- **Multi-language Support**: English, Arabic, French, Hausa, and Yoruba
- **Audio Playback**: High-quality Quran recitations
- **Progress Tracking**: Track learning progress and completed courses
- **Bookmarking**: Save favorite surahs and duas
- **Search Functionality**: Powerful search across all content

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)
- Java Development Kit (JDK 11)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/AssHaabulQuranApp.git
   cd AssHaabulQuranApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Set up environment**
   ```bash
   # Copy environment template
   cp .env.example .env
   # Edit .env with your API keys and configurations
   ```

### Running the App

#### Android
```bash
# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android
```

#### iOS
```bash
# Start Metro bundler
npm start

# Run on iOS (in another terminal)
npm run ios
```

### Development
```bash
# Run tests
npm test

# Lint code
npm run lint

# Type checking
npm run type-check
```

## 📱 App Store Deployment

### Android (Google Play Store)

1. **Generate Release APK**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. **Generate Signed AAB** (for Play Store)
   ```bash
   ./gradlew bundleRelease
   ```

3. **Upload to Play Console**
   - Go to [Google Play Console](https://play.google.com/console)
   - Create new app or select existing
   - Upload AAB file
   - Fill in store listing details
   - Set up content rating
   - Review and publish

### iOS (Apple App Store)

1. **Build for Release**
   ```bash
   npx react-native run-ios --configuration=Release
   ```

2. **Archive in Xcode**
   - Open `ios/AssHaabulQuranApp.xcworkspace` in Xcode
   - Select "Any iOS Device" as target
   - Product → Archive
   - Distribute App → App Store Connect

3. **Submit via App Store Connect**
   - Go to [App Store Connect](https://appstoreconnect.apple.com)
   - Create new app
   - Upload build
   - Fill in app information
   - Submit for review

## 🏗️ Architecture

### Project Structure
```
src/
├── components/          # Reusable UI components
├── screens/            # Screen components
├── navigation/         # Navigation configuration
├── context/           # React Context providers
├── services/          # API and business logic
├── utils/             # Utility functions
├── types/             # TypeScript type definitions
├── constants/         # App constants and themes
└── data/             # Static data and mock data
```

### Key Technologies
- **React Native 0.72**: Mobile app framework
- **TypeScript**: Type-safe JavaScript
- **React Navigation 6**: Navigation library
- **React Native Paper**: Material Design components
- **AsyncStorage**: Local data persistence
- **Axios**: HTTP client for API calls
- **React Native Vector Icons**: Icon library
- **React Native Reanimated**: Smooth animations

## 🔧 Configuration

### API Endpoints
- **Quran API**: `https://api.alquran.cloud/v1`
- **Prayer Times API**: `https://api.aladhan.com/v1`

### App Configuration
Edit `src/constants/config.ts`:
```typescript
export const CONFIG = {
  API_BASE_URL: 'https://your-api.com',
  DEFAULT_RECITER: 'ar.alafasy',
  DEFAULT_TRANSLATION: 'en.sahih',
  PRAYER_CALCULATION_METHOD: 2,
  // ... more config
};
```

### Theme Customization
Modify `src/constants/theme.ts`:
```typescript
export const colors = {
  primary: '#1C6758',    // Islamic green
  accent: '#FF9800',     // Orange accent
  // ... customize colors
};
```

## 📊 Features Roadmap

### Phase 1 (Current)
- ✅ Basic app structure and navigation
- ✅ Quran reader with audio
- ✅ Prayer times and Qibla
- ✅ Duas and Hadith collections
- ✅ Islamic courses

### Phase 2 (Coming Soon)
- 🔄 Live streaming classes
- 🔄 Community features
- 🔄 Advanced search with filters
- 🔄 Personalized learning paths
- 🔄 Social sharing features

### Phase 3 (Future)
- 📅 Bookmarking and note-taking
- 📅 Offline Quran download
- 📅 Multiple reciter audio
- 📅 Advanced analytics
- 📅 Multi-language content

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Bug Reports

Found a bug? Please create an issue with:
- Device and OS version
- App version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Quran API** by Islamic Network
- **Prayer Times API** by Aladhan
- **Islamic design inspiration** from various Islamic apps
- **Community feedback** from beta testers
- **Open source libraries** used in this project

## 📞 Support

- **Email**: support@ashaabulquran.com
- **Website**: https://ashaabulquran.com
- **Discord**: [Join our community](https://discord.gg/ashaabulquran)
- **WhatsApp**: [Community Group](https://chat.whatsapp.com/Drx3c72aeCIDWM73PpcGvw)

## 📈 Analytics & Privacy

This app respects user privacy and follows Islamic principles:
- ✅ No personal data collection without consent
- ✅ All user data stored locally by default
- ✅ Optional cloud sync with encryption
- ✅ Transparent privacy policy
- ✅ GDPR compliant

---

**"Seek knowledge from the cradle to the grave"** - Prophet Muhammad (PBUH)

Made with ❤️ for the Muslim Ummah
