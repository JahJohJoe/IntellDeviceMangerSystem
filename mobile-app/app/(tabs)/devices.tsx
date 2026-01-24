import { View, FlatList, StyleSheet, Share } from 'react-native';
import { List, FAB, Searchbar, Text, Card, IconButton } from 'react-native-paper';
import { useState } from 'react';
import { Colors, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';

const MOCK_DEVICES = [
  { id: 1, name: 'Conveyor Belt A', status: 'normal', location: 'Zone 1' },
  { id: 2, name: 'Robotic Arm B', status: 'error', location: 'Zone 2' },
  { id: 3, name: 'Packaging Unit C', status: 'maintenance', location: 'Zone 1' },
  { id: 4, name: 'Sensor Array D', status: 'normal', location: 'Zone 3' },
];

export default function DevicesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();

  const router = useRouter();

  const onChangeSearch = (query: string) => setSearchQuery(query);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return Colors.success;
      case 'error': return Colors.error;
      case 'maintenance': return Colors.warning;
      default: return Colors.secondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal': return t('normal');
      case 'error': return t('error');
      case 'maintenance': return t('maintenance');
      default: return status.toUpperCase();
    }
  };

  const onShare = async (device: any) => {
    try {
      const result = await Share.share({
        message: `Device: ${device.name}\nStatus: ${device.status}\nLocation: ${device.location}`,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.deviceIcon}>
          <MaterialCommunityIcons name="cube-outline" size={24} color={Colors.primary} />
        </View>
        <View style={styles.deviceInfo}>
          <Text variant="titleMedium" style={{ fontWeight: 'bold', color: Colors.textPrimary }}>
            {item.name}
          </Text>
          <Text variant="bodySmall" style={{ color: Colors.textSecondary }}>
            {item.location}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
            <Text style={{ color: getStatusColor(item.status), fontSize: 10, fontWeight: 'bold' }}>
              {getStatusText(item.status)}
            </Text>
          </View>
          <IconButton 
            icon="share-variant" 
            size={20} 
            iconColor={Colors.secondary} 
            onPress={() => onShare(item)}
            style={{ margin: 0, marginTop: 4 }}
          />
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder={t('searchDevices')}
        onChangeText={onChangeSearch}
        value={searchQuery}
        style={styles.searchBar}
        inputStyle={{ color: Colors.textPrimary }}
        elevation={0}
      />
      <FlatList
        data={MOCK_DEVICES}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
      <FAB
        style={styles.fab}
        icon="plus"
        color="white"
        onPress={() => router.push('/devices/add')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchBar: {
    margin: Spacing.m,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.m,
  },
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingBottom: 80,
  },
  card: {
    marginBottom: Spacing.s,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.m,
    ...Shadows.soft,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  deviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  deviceInfo: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  fab: {
    position: 'absolute',
    margin: Spacing.m,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.primary,
  },
});
