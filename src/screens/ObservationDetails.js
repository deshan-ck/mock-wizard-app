import DateTimePicker from '@react-native-community/datetimepicker';
import { useContext, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { WizardContext } from '../context/WizardContext';
import { getTranslation } from '../utils/translations';

export default function ObservationDetails({ navigation }) {

  const { location, setLocation, description, setDescription, date, setDate, language, setLanguage } =
    useContext(WizardContext);

  const [showPicker, setShowPicker] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const languages = ['English', 'Sinhala', 'Tamil'];

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setShowLanguageModal(false);
  };

  const onDateChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) setDate(selectedDate);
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

      <Text style={styles.title}>{getTranslation(language, 'observationDetails')}</Text>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>{getTranslation(language, 'observedLocation')}</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
        />

        <Text style={styles.label}>{getTranslation(language, 'description')}</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>{getTranslation(language, 'observedDate')}</Text>
        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          style={styles.input}
        >
          <Text style={styles.dateText}>{date.toDateString()}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            onChange={onDateChange}
          />
        )}

        <View style={styles.tags}>
          <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
          <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
          <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
          <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
          <Text style={styles.tag}>{getTranslation(language, 'label')}</Text>
        </View>
      </ScrollView>

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>{getTranslation(language, 'previous')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Showcase')}
        >
          <Text style={styles.btnText}>{getTranslation(language, 'next')}</Text>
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
                  {lang === 'Sinhala' ? 'සිංහල' : lang === 'Tamil' ? 'தமිழ்' : 'English'}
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
  scrollContent: {
    flex: 1,
    marginBottom: 10
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    marginTop: 8
  },
  input: {
    backgroundColor: '#E8E8E8',
    padding: 15,
    borderRadius: 8,
    fontSize: 14,
    color: '#000',
    marginBottom: 10
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top'
  },
  dateText: {
    fontSize: 14,
    color: '#000'
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
    marginBottom: 10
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
