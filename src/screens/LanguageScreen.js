import { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WizardContext } from '../context/WizardContext';
import { getTranslation } from '../utils/translations';

export default function LanguageScreen({ navigation }) {

  const { language, setLanguage } = useContext(WizardContext);

  const select = (lang) => {
    console.log('Language selected:', lang);
    setLanguage(lang);
    console.log('Navigating to AddImage1');
    navigation.navigate('AddImage1');
  };

  return (
    <View style={styles.container}>
      <View style={styles.bottomCard}>
        <Text style={styles.title}>{getTranslation(language || 'English', 'selectLanguage')}</Text>

        <TouchableOpacity style={styles.button} onPress={() => select('Sinhala')}>
          <Text style={styles.buttonText}>සිංහල</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => select('Tamil')}>
          <Text style={styles.buttonText}>தமிழ்</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => select('English')}>
          <Text style={styles.buttonText}>English</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8E8E8'
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#000'
  },
  button: {
    backgroundColor: '#E5E5E5',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#000'
  }
});