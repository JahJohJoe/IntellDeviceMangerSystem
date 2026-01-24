import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Appbar } from 'react-native-paper';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { Colors, Spacing } from '../../constants/theme';

export default function AddDeviceScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !location) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Device added successfully!');
      router.back();
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: Colors.background }}>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={t('addDevice')} />
      </Appbar.Header>

      <View style={styles.content}>
        <TextInput
          label={t('deviceName')}
          placeholder={t('enterDeviceName')}
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label={t('location')}
          placeholder={t('enterLocation')}
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
        />
        <Button 
          mode="contained" 
          onPress={handleSubmit} 
          loading={loading} 
          style={styles.button}
        >
          {t('submit')}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.m,
  },
  input: {
    marginBottom: Spacing.m,
    backgroundColor: Colors.surface,
  },
  button: {
    marginTop: Spacing.s,
    paddingVertical: 6,
  },
});
