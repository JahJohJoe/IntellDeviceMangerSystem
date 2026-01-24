import { View, StyleSheet } from 'react-native';
import { List, RadioButton, Text, Divider, Appbar } from 'react-native-paper';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing } from '../../constants/theme';
import { useRouter } from 'expo-router';

const LANGUAGE_KEY = 'user-language';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  // Initialize with current language, but don't update on change to prevent UI jump
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language);
  const router = useRouter();

  const changeLanguage = async (lang: string) => {
    setSelectedLanguage(lang);
    await i18n.changeLanguage(lang);
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: Colors.background }}>
        <Appbar.Content title={t('settings')} />
      </Appbar.Header>

      <View style={styles.content}>
        <Text variant="titleMedium" style={styles.header}>{t('language')}</Text>
        
        <View style={styles.section}>
          <RadioButton.Group onValueChange={changeLanguage} value={selectedLanguage}>
            <List.Item
              title={t('english')}
              left={() => <List.Icon icon="web" />}
              right={() => <RadioButton value="en" />}
              onPress={() => changeLanguage('en')}
            />
            <Divider />
            <List.Item
              title={t('chinese')}
              left={() => <List.Icon icon="web" />}
              right={() => <RadioButton value="zh" />}
              onPress={() => changeLanguage('zh')}
            />
            <Divider />
            <List.Item
              title={t('traditionalChinese')}
              left={() => <List.Icon icon="web" />}
              right={() => <RadioButton value="zh-TW" />}
              onPress={() => changeLanguage('zh-TW')}
            />
          </RadioButton.Group>
        </View>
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
  header: {
    marginBottom: Spacing.s,
    color: Colors.textSecondary,
    marginLeft: Spacing.s,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
