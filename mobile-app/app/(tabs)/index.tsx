import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button, Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Shadows, BorderRadius } from '../../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function DashboardScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text variant="titleLarge" style={styles.greeting}>{t('welcome')}, Technician John</Text>
          <Text variant="bodyMedium" style={styles.date}>{t('date')}, 2026-01-20</Text>
        </View>
      </View>

      <Text variant="headlineSmall" style={styles.sectionTitle}>{t('overview')}</Text>
      
      <View style={styles.statsRow}>
        <Card style={[styles.statCard, styles.cardEffect]}>
          <Card.Content>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons name="cube-outline" size={24} color={Colors.primary} />
            </View>
            <Text variant="displayMedium" style={styles.statNumber}>12</Text>
            <Text variant="bodyMedium" style={styles.statLabel}>{t('totalDevices')}</Text>
          </Card.Content>
        </Card>
        
        <Card style={[styles.statCard, styles.cardEffect]}>
          <Card.Content>
            <View style={[styles.iconContainer, { backgroundColor: '#FEF2F2' }]}>
              <MaterialCommunityIcons name="alert-circle-outline" size={24} color={Colors.error} />
            </View>
            <Text variant="displayMedium" style={[styles.statNumber, { color: Colors.error }]}>2</Text>
            <Text variant="bodyMedium" style={styles.statLabel}>{t('activeAlerts')}</Text>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.sectionHeader}>
        <Text variant="headlineSmall" style={styles.sectionTitle}>{t('recentMaintenance')}</Text>
        <Button mode="text" onPress={() => router.push('/maintenance')}>{t('seeAll')}</Button>
      </View>

      <Card style={[styles.taskCard, styles.cardEffect]}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: '#DCFCE7' }]}>
            <Text style={{ color: '#166534', fontSize: 12, fontWeight: '600' }}>{t('completed')}</Text>
          </View>
          <Text variant="bodySmall" style={{ color: Colors.textSecondary }}>2 hours ago</Text>
        </View>
        <Card.Title 
          title="Motor Issue - #1234" 
          titleStyle={styles.cardTitle}
          subtitle="Belt replacement and lubrication"
          left={(props) => <Avatar.Icon {...props} icon="check" style={{ backgroundColor: Colors.success }} />}
        />
      </Card>

      <Card style={[styles.taskCard, styles.cardEffect]}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: '#FEF2F2' }]}>
            <Text style={{ color: '#991B1B', fontSize: 12, fontWeight: '600' }}>{t('pending')}</Text>
          </View>
          <Text variant="bodySmall" style={{ color: Colors.textSecondary }}>Yesterday</Text>
        </View>
        <Card.Title 
          title="Sensor Error - #5678" 
          titleStyle={styles.cardTitle}
          subtitle="Fluctuating readings require calibration"
          left={(props) => <Avatar.Icon {...props} icon="alert" style={{ backgroundColor: Colors.error }} />}
        />
        <Card.Actions style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <Button 
            mode="contained" 
            onPress={() => router.push('/maintenance')}
            style={{ borderRadius: BorderRadius.s, flex: 1 }}
          >
            {t('resolveNow')}
          </Button>
        </Card.Actions>
      </Card>

    </ScrollView>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.l,
    marginTop: Spacing.s,
  },
  greeting: {
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  date: {
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.m,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.l,
    marginBottom: Spacing.s,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.m,
  },
  cardEffect: {
    ...Shadows.soft,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.s,
  },
  statNumber: {
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  statLabel: {
    color: Colors.textSecondary,
  },
  taskCard: {
    marginBottom: Spacing.m,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.m,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  cardTitle: {
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
});
