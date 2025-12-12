import { useContext, useRef, useState } from 'react';
import { Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WizardContext } from '../context/WizardContext';
import { getTranslation } from '../utils/translations';

const { width } = Dimensions.get('window');

export default function Showcase({ navigation }) {

  const { image1, image2, image3, language, setLanguage } = useContext(WizardContext);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const scrollViewRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const languages = ['English', 'Sinhala', 'Tamil'];
  const images = [image1, image2, image3].filter(img => img);

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setShowLanguageModal(false);
  };

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (width - 40));
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.languageDropdown}
          onPress={() => setShowLanguageModal(true)}
        >
          <Text style={styles.languageText}>{language || 'English'}</Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>{getTranslation(language, 'showcase')}</Text>

      <ScrollView 
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={width - 40}
        snapToAlignment="start"
        style={styles.imageScroller}
        contentContainerStyle={styles.imageScrollContent}
      >
        {images.map((img, index) => (
          <View key={index} style={styles.imageContainer}>
            <Image source={{ uri: img }} style={styles.imageCard} resizeMode="cover" />
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              currentIndex === index && styles.paginationDotActive
            ]}
          />
        ))}
      </View>

      <View style={styles.tags}>
        <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
        <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
        <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
        <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
        <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
      </View>

      <View style={styles.btnRow}>
        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => {
            if (currentIndex > 0) {
              scrollViewRef.current?.scrollTo({ x: (currentIndex - 1) * (width - 40), animated: true });
            } else {
              navigation.goBack();
            }
          }}
        >
          <Text style={styles.btnText}>{getTranslation(language, 'previous')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            if (currentIndex < images.length - 1) {
              scrollViewRef.current?.scrollTo({ x: (currentIndex + 1) * (width - 40), animated: true });
            } else {
              navigation.navigate('Home');
            }
          }}
        >
          <Text style={styles.btnText}>
            {currentIndex === images.length - 1 
              ? getTranslation(language, 'finish') 
              : getTranslation(language, 'next')}
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showLanguageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <Pressable 
          style={styles.modalOverlay}
          onPress={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalContent}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.languageOption,
                  language === lang && styles.selectedLanguage
                ]}
                onPress={() => selectLanguage(lang)}
              >
                <Text style={[
                  styles.languageOptionText,
                  language === lang && styles.selectedLanguageText
                ]}>
                  {lang === 'Sinhala' ? 'සිංහල' : lang === 'Tamil' ? 'தமிழ்' : 'English'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 50
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 10
  },
  languageDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8
  },
  languageText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500'
  },
  dropdownArrow: {
    fontSize: 10,
    color: '#666',
    marginLeft: 4
  },
  title: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000',
    marginBottom: 20
  },
  imageScroller: {
    height: 380,
    marginBottom: 15
  },
  imageScrollContent: {
    paddingRight: 0
  },
  imageContainer: {
    width: width - 40,
    height: 380,
    marginRight: 0,
    paddingHorizontal: 0
  },
  imageCard: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    backgroundColor: '#DEDEDE'
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D0D0D0',
    marginHorizontal: 4
  },
  paginationDotActive: {
    backgroundColor: '#808080',
    width: 10,
    height: 10,
    borderRadius: 5
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20
  },
  tag: {
    backgroundColor: '#E0D0F0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    margin: 4,
    fontSize: 12,
    color: '#000'
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 10
  },
  btn: {
    backgroundColor: '#E0E0E0',
    padding: 16,
    borderRadius: 8,
    flex: 1
  },
  btnText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    letterSpacing: 1
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 50,
    paddingRight: 20
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 4,
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  languageOption: {
    padding: 12,
    borderRadius: 6
  },
  selectedLanguage: {
    backgroundColor: '#E8E8E8'
  },
  languageOptionText: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center'
  },
  selectedLanguageText: {
    fontWeight: '600'
  }
});
