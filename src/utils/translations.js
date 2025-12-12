const translations = {
  English: {
    selectLanguage: 'Select Language',
    addImage1: 'Add Image 1',
    addImage2: 'Add Image 2',
    addImage3: 'Add Image 3',
    selectImageFromGallery: 'Select image from gallery',
    next: 'NEXT',
    previous: 'PREVIOUS',
    finish: 'FINISH',
    edit: 'EDIT',
    observationDetails: 'Observation Details',
    observedLocation: 'Observed Location',
    description: 'Description',
    observedDate: 'Observed Date',
    showcase: 'Showcase',
    label: 'Label'
  },
  Sinhala: {
    selectLanguage: 'භාෂාව තෝරන්න',
    addImage1: 'පින්තූරය 1 එක් කරන්න',
    addImage2: 'පින්තූරය 2 එක් කරන්න',
    addImage3: 'පින්තූරය 3 එක් කරන්න',
    selectImageFromGallery: 'ගැලරියෙන් පින්තූරයක් තෝරන්න',
    next: 'ඊළඟ',
    previous: 'පෙර',
    finish: 'අවසන්',
    edit: 'සංස්කරණය',
    observationDetails: 'නිරීක්ෂණ විස්තර',
    observedLocation: 'නිරීක්ෂණ ස්ථානය',
    description: 'විස්තරය',
    observedDate: 'නිරීක්ෂණ දිනය',
    showcase: 'ප්‍රදර්ශනය',
    label: 'ලේබලය'
  },
  Tamil: {
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    addImage1: 'படம் 1 சேர்க்கவும்',
    addImage2: 'படம் 2 சேர்க்கவும்',
    addImage3: 'படம் 3 சேர்க்கவும்',
    selectImageFromGallery: 'தொகுப்பிலிருந்து படத்தைத் தேர்ந்தெடுக்கவும்',
    next: 'அடுத்து',
    previous: 'முந்தைய',
    finish: 'முடிக்கவும்',
    edit: 'திருத்து',
    observationDetails: 'கண்காணிப்பு விவரங்கள்',
    observedLocation: 'கண்காணிக்கப்பட்ட இடம்',
    description: 'விளக்கம்',
    observedDate: 'கண்காணிக்கப்பட்ட தேதி',
    showcase: 'காட்சி',
    label: 'லேபிள்'
  }
};

export function getTranslation(language, key) {
  return translations[language]?.[key] || translations.English[key];
}

export default translations;
