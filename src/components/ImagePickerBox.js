import * as ImagePicker from 'expo-image-picker';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getTranslation } from '../utils/translations';

export default function ImagePickerBox({ image, setImage, language }) {

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1
    });

    if (!result.cancelled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <TouchableOpacity style={styles.box} onPress={pickImage}>
      {image ? (
        <Image source={{ uri: image }} style={styles.preview} />
      ) : (
        <View style={styles.placeholderContainer}>
          <View style={styles.iconContainer}>
            <View style={styles.iconBox}>
              <View style={styles.mountainShape1} />
              <View style={styles.mountainShape2} />
              <View style={styles.sunCircle} />
            </View>
          </View>
          <Text style={styles.text}>{getTranslation(language || 'English', 'selectImageFromGallery')}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    height: 660,
    backgroundColor: '#DEDEDE',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  },
  preview: {
    width: '100%',
    height: '100%',
    borderRadius: 20
  },
  placeholderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconBox: {
    width: 52,
    height: 44,
    backgroundColor: '#B0B0B0',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#999999',
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 5,
    overflow: 'hidden'
  },
  mountainShape1: {
    position: 'absolute',
    bottom: 0,
    left: 6,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#888888'
  },
  mountainShape2: {
    position: 'absolute',
    bottom: 0,
    right: 5,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 18,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#787878'
  },
  sunCircle: {
    position: 'absolute',
    top: 5,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#888888'
  },
  text: {
    color: '#999999',
    fontSize: 12,
    textAlign: 'center'
  }
});
