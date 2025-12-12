# Wizard App

A multi-step wizard app built with Expo and React Native for collecting observation data with images.

## Features

- **Language Selection**: Support for English, Sinhala, and Tamil with dynamic language switching
- **Step-by-Step Image Upload**: Upload up to 3 images with an intuitive gallery picker
- **Observation Details Form**: Collect location, description, date, and labels
- **Showcase Preview**: Swipeable image carousel with pagination
- **Edit Capability**: Navigate back to any step to modify data
- **Persistent State**: Global state management using React Context API
- **Interactive Dropdowns**: Language selection available on every screen

## Tech Stack

- **Expo SDK 54**: React Native framework for cross-platform development
- **React Navigation 7**: Native stack navigation for smooth screen transitions
- **React Context API**: Global state management for wizard flow
- **expo-image-picker**: Image selection from device gallery
- **@react-native-community/datetimepicker**: Date selection component

## Project Structure

```
wizard-app/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ImagePickerBox.js
│   │   └── ButtonPrimary.js
│   ├── context/          # Global state management
│   │   └── WizardContext.js
│   ├── navigation/       # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/          # App screens
│   │   ├── SplashScreen.js
│   │   ├── LanguageScreen.js
│   │   ├── AddImage1.js
│   │   ├── AddImage2.js
│   │   ├── AddImage3.js
│   │   ├── ObservationDetails.js
│   │   ├── Showcase.js
│   │   └── HomeScreen.js
│   └── utils/            # Utility functions
│       └── translations.js
├── App.js               # Root component
└── package.json         # Dependencies
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wizard-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

4. Run on your device:
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator / `i` for iOS simulator

## Screen Flow

1. **Splash Screen** → Auto-navigates to Language Selection after 1.5s
2. **Language Screen** → Select preferred language (English/Sinhala/Tamil)
3. **Add Image 1** → Upload first image from gallery
4. **Add Image 2** → Upload second image (optional)
5. **Add Image 3** → Upload third image (optional)
6. **Observation Details** → Enter location, description, date, and labels
7. **Showcase** → Preview all images with swipeable carousel
8. **Home** → Final screen with edit option

## Features in Detail

### Multi-Language Support
- Three languages: English, සිංහල (Sinhala), தமிழ் (Tamil)
- Language dropdown accessible from top-right corner on all screens
- Instant UI updates when language is changed

### Image Upload
- Custom image picker component with gallery icon
- Support for up to 3 images
- Previous/Next navigation between image screens
- Gray placeholder with mountain icon when no image selected

### Observation Form
- Location text input
- Multi-line description textarea
- Date picker with native calendar
- Five customizable label tags

### Image Showcase
- Horizontal swipeable carousel
- Pagination dots indicating current image
- Dynamic button labels (NEXT/FINISH based on position)
- Smooth snap-to-image scrolling

## Dependencies

```json
{
  "expo": "~54.0.28",
  "react": "18.3.1",
  "react-native": "0.76.5",
  "@react-navigation/native": "^7.0.15",
  "@react-navigation/native-stack": "^7.1.10",
  "expo-image-picker": "~17.0.10",
  "@react-native-community/datetimepicker": "8.4.4"
}
```

## Development

- Built as part of an internship assignment
- Follows Expo and React Native best practices
- Uses functional components with Hooks
- Implements Context API for state management
- Responsive design with dynamic dimensions

## License

MIT

## Author

Developed as an internship project assignment
