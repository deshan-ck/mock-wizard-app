import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

export default function SplashScreen({ navigation }) {
  
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Language');
    }, 1500);
  }, []);

  return <View style={styles.container} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  }
});
