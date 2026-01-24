import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Avatar, Text, List, Button, Appbar, Divider, IconButton, TextInput, Portal, Dialog } from 'react-native-paper';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Spacing, Shadows, BorderRadius } from '../../constants/theme';

export default function MeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/300');
  const [phone, setPhone] = useState('138****8888');
  const [email, setEmail] = useState('john@techcorp.com');
  const [isWeChatBound, setIsWeChatBound] = useState(false);
  
  // Dialog state
  const [visible, setVisible] = useState(false);
  const [editField, setEditField] = useState<'phone' | 'email' | null>(null);
  const [tempValue, setTempValue] = useState('');

  const showDialog = (field: 'phone' | 'email', value: string) => {
    setEditField(field);
    setTempValue(value);
    setVisible(true);
  };

  const hideDialog = () => setVisible(false);

  const saveEdit = () => {
    if (editField === 'phone') setPhone(tempValue);
    if (editField === 'email') setEmail(tempValue);
    hideDialog();
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const toggleWeChat = () => {
    if (isWeChatBound) {
      Alert.alert(t('unbind'), t('areYouSureUnbind'), [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => setIsWeChatBound(false) }
      ]);
    } else {
      setIsWeChatBound(true);
      Alert.alert('Success', t('bindSuccess'));
    }
  };

  return (
    <View style={styles.container}>
      {/* Immersive Header */}
      <View style={styles.headerBackground}>
        <IconButton 
          icon="cog" 
          iconColor={Colors.textPrimary} 
          size={24} 
          style={styles.settingsIcon}
          onPress={() => router.push('/settings')} 
        />
        <View style={styles.profileContent}>
          <View style={styles.avatarWrapper}>
            <Avatar.Image size={80} source={{ uri: avatar }} />
            <IconButton 
              icon="camera" 
              size={20} 
              style={styles.editAvatarBtn}
              containerColor={Colors.surface}
              onPress={pickImage}
            />
          </View>
          <Text variant="headlineSmall" style={styles.userName}>Technician John</Text>
          <Text variant="bodyMedium" style={styles.userOrg}>{t('organization')}: Tech Corp Ltd.</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <List.Section>
            <List.Subheader>{t('account')}</List.Subheader>
            
            <List.Item
              title={t('phone')}
              description={phone}
              left={() => <List.Icon icon="cellphone" />}
              right={() => <IconButton icon="pencil" size={20} onPress={() => showDialog('phone', phone)} />}
            />
            <Divider />
            
            <List.Item
              title={t('email')}
              description={email}
              left={() => <List.Icon icon="email" />}
              right={() => <IconButton icon="pencil" size={20} onPress={() => showDialog('email', email)} />}
            />
            <Divider />

            <List.Item
              title={t('wechat')}
              description={isWeChatBound ? t('bound') : t('unbound')}
              left={() => <List.Icon icon="wechat" color={isWeChatBound ? '#07C160' : undefined} />}
              right={() => (
                <Button mode={isWeChatBound ? 'outlined' : 'contained'} onPress={toggleWeChat} compact>
                  {isWeChatBound ? t('unbind') : t('bindWeChat')}
                </Button>
              )}
            />
          </List.Section>
        </View>
      </ScrollView>

      <Portal>
        <Dialog visible={visible} onDismiss={hideDialog}>
          <Dialog.Title>Edit {editField === 'phone' ? t('phone') : t('email')}</Dialog.Title>
          <Dialog.Content>
            <TextInput
              value={tempValue}
              onChangeText={setTempValue}
              mode="outlined"
              autoFocus
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={hideDialog}>Cancel</Button>
            <Button onPress={saveEdit}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBackground: {
    paddingTop: 60, // Safe area approximation
    paddingBottom: Spacing.l,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadows.soft,
    zIndex: 1,
  },
  settingsIcon: {
    position: 'absolute',
    top: 50,
    right: 16,
    zIndex: 2,
  },
  profileContent: {
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Spacing.m,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    margin: 0,
  },
  userName: {
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  userOrg: {
    color: Colors.textSecondary,
    marginTop: 4,
  },
  content: {
    padding: Spacing.m,
    paddingTop: Spacing.l,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.m,
    ...Shadows.soft,
    overflow: 'hidden',
  },
});
