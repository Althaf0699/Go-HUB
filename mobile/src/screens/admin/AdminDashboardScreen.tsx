import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Activity, LayoutDashboard, Users } from 'lucide-react-native';
import { RootStackParamList } from '../../navigation/types';
import { HeaderBar } from '../../components/common/HeaderBar';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { fetchAdminOverview } from '../../services/api';
import { useAuthStore } from '../../stores/useAuthStore';
import { AdminOverviewData } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { COLORS, RADIUS } from '../../theme/tokens';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const AdminDashboardScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { loginAs, logout } = useAuthStore();
  const [data, setData] = React.useState<AdminOverviewData | null>(null);
  const [activeSection, setActiveSection] = React.useState<'overview' | 'dispatch' | 'users'>(
    'overview'
  );

  React.useEffect(() => {
    fetchAdminOverview().then(setData);
  }, []);

  const navTabs = [
    { id: 'overview' as const, label: 'Overview & Fleet', icon: LayoutDashboard },
    { id: 'dispatch' as const, label: 'Dispatch Feed', icon: Activity },
    { id: 'users' as const, label: 'User Verification', icon: Users },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        variant="dark"
        roleLabel="Ops Admin"
        rightActionLabel="Exit Admin"
        onRightAction={() => {
          loginAs('passenger');
          navigation.reset({ index: 0, routes: [{ name: 'PassengerTabs' }] });
        }}
        onLogoPress={() => navigation.navigate('Landing')}
        onLogout={() => {
          logout();
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        }}
      />

      {/* Admin Sub-Nav */}
      <View style={styles.subNav}>
        {navTabs.map((t) => {
          const Icon = t.icon;
          const active = activeSection === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setActiveSection(t.id)}
              style={[styles.subTab, active && styles.subTabActive]}
            >
              <Icon size={14} color={active ? COLORS.white : COLORS.slate[600]} />
              <Text style={[styles.subTabText, active && styles.subTabTextActive]}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>GOHOP Platform Operations</Text>
          <Text style={styles.subtitle}>
            Real-time mobility telemetry across urban fleet and highway carpools.
          </Text>
        </View>

        {!data ? (
          <ActivityIndicator size="large" color={COLORS.brand.navy} style={{ marginTop: 32 }} />
        ) : (
          <>
            <View style={styles.kpiGrid}>
              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>ACTIVE RIDES NOW</Text>
                <View style={styles.kpiValRow}>
                  <Text style={styles.kpiVal}>{data.active_rides_now.toLocaleString('en-IN')}</Text>
                  <View style={styles.liveDot} />
                </View>
                <Text style={styles.kpiSub}>1,024 Bikes • 340 Autos • 118 Carpools</Text>
              </Card>

              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>COMPLETED TODAY</Text>
                <Text style={styles.kpiVal}>{data.completed_today.toLocaleString('en-IN')}</Text>
                <Text style={styles.kpiGreen}>99.8% Completion</Text>
              </Card>

              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>ACTIVE DRIVERS</Text>
                <Text style={styles.kpiVal}>{data.active_drivers.toLocaleString('en-IN')}</Text>
                <Text style={styles.kpiSub}>Across 14 major metros</Text>
              </Card>

              <Card style={styles.kpiCard}>
                <Text style={styles.kpiLabel}>PLATFORM GMV TODAY</Text>
                <Text style={[styles.kpiVal, { color: COLORS.brand.greenDark }]}>
                  {formatCurrency(data.gross_revenue_today)}
                </Text>
                <Text style={styles.kpiSub}>Zero surge policy active</Text>
              </Card>
            </View>

            <Card style={styles.logsCard}>
              <Text style={styles.logsTitle}>Live Dispatch Telemetry</Text>
              <View style={styles.logList}>
                {data.recent_logs.map((log, i) => (
                  <View key={i} style={styles.logItem}>
                    <View style={styles.logTop}>
                      <Text style={styles.logTime}>{log.time}</Text>
                      <Badge variant="success">{log.status}</Badge>
                    </View>
                    <Text style={styles.logEvent}>{log.event}</Text>
                  </View>
                ))}
              </View>
            </Card>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.slate[100] },
  subNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[200],
  },
  subTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: RADIUS.sm,
  },
  subTabActive: { backgroundColor: COLORS.brand.navy },
  subTabText: { fontSize: 11, fontWeight: '700', color: COLORS.slate[600] },
  subTabTextActive: { color: COLORS.white },
  scroll: { padding: 16, gap: 14, paddingBottom: 28 },
  header: { gap: 4 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.slate[900] },
  subtitle: { fontSize: 12, color: COLORS.slate[500] },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '48.3%', gap: 4, padding: 14 },
  kpiLabel: { fontSize: 10, fontWeight: '800', color: COLORS.slate[500] },
  kpiValRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  kpiVal: { fontSize: 21, fontWeight: '800', color: COLORS.brand.navy, marginTop: 2 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.brand.green },
  kpiSub: { fontSize: 10, color: COLORS.slate[500] },
  kpiGreen: { fontSize: 10, fontWeight: '700', color: COLORS.brand.greenDark },
  logsCard: { gap: 12 },
  logsTitle: { fontSize: 16, fontWeight: '800', color: COLORS.slate[900] },
  logList: { gap: 10 },
  logItem: {
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.slate[50],
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    gap: 6,
  },
  logTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logTime: { fontSize: 11, color: COLORS.slate[400], fontWeight: '700' },
  logEvent: { fontSize: 12, fontWeight: '600', color: COLORS.slate[800], lineHeight: 17 },
});
