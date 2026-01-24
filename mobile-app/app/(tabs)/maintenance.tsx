import { useState } from 'react';
import { View, ScrollView, StyleSheet, Image, Alert } from 'react-native';
import { TextInput, Button, Title } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from 'react-i18next';
import { Colors, Spacing } from '../../constants/theme';

export default function MaintenanceScreen() {
  const [deviceId, setDeviceId] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  
  const takePhoto = async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
          Alert.alert('Permission needed', 'Camera permission is required to take photos.');
          return;
      }
      
      let result = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [4, 3],
          quality: 1,
      });
      
      if (!result.canceled) {
          setImage(result.assets[0].uri);
      }
  }

  const handleSubmit = async () => {
    if (!deviceId || !description) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Maintenance log submitted successfully!');
      setDeviceId('');
      setDescription('');
      setImage(null);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>{t('submitMaintenance')}</Title>
      
      <TextInput
        label={t('selectDevice')}
        value={deviceId}
        onChangeText={text => setDeviceId(text)}
        style={styles.input}
        mode="outlined"
      />
      
      <TextInput
        label={t('issueDescription')}
        placeholder={t('describeIssue')}
        value={description}
        onChangeText={text => setDescription(text)}
        multiline
        numberOfLines={4}
        style={styles.input}
        mode="outlined"
      />

      <View style={styles.buttonRow}>
        <Button icon="camera" mode="contained" onPress={takePhoto} style={styles.mediaButton}>
            {t('takePhoto')}
        </Button>
        <Button icon="image" mode="outlined" onPress={pickImage} style={styles.mediaButton}>
            {t('takePhoto')}
        </Button>
      </View>

      {image && <Image source={{ uri: image }} style={styles.image} />}

      <Button 
        mode="contained" 
        onPress={handleSubmit} 
        loading={loading}
        disabled={loading}
        style={styles.submitButton}
      >
        {t('submit')}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.m,
    backgroundColor: Colors.background,
  },
  title: {
    marginBottom: Spacing.m,
    textAlign: 'center',
    color: Colors.textPrimary,
  },
  input: {
    marginBottom: Spacing.m,
    backgroundColor: Colors.surface,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.m,
  },
  mediaButton: {
    flex: 0.48,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: Spacing.m,
    borderRadius: 8,
  },
  submitButton: {
    marginTop: Spacing.s,
    paddingVertical: 6,
  },
});
