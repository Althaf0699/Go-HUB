import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MapPin, Navigation } from 'lucide-react-native';
import { RootStackParamList } from '../../navigation/types';
import { HeaderBar } from '../../components/common/HeaderBar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { fetchDriverEarnings, updateDriverDuty } from '../../services/api';
import { useAuthStore } from '../../stores/useAuthStore';
import { DriverEarningsSummary } from '../../types';
import { COLORS, RADIUS } from '../../theme/tokens';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const DriverDashboardScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { loginAs, logout } = useAuthStore();
  const [isOnline, setIsOnline] = React.useState(true);
  const [activeRequest, setActiveRequest] = React.useState(true);
  const [earnings, setEarnings] = React.useState<DriverEarningsSummary | null>(null);

  React.useEffect(() => {
    fetchDriverEarnings().then(setEarnings).catch(() => null);
  }, []);

  const toggleDuty = async () => {
    const next = !isOnline;
    setIsOnline(next);
    await updateDriverDuty(next, 12.9352, 77.6245).catch(() => null);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        variant="dark"
        roleLabel="Driver"
        rightActionLabel="Passenger View"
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

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Duty Toggle Banner */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={toggleDuty}
          style={[
            styles.dutyBanner,
            isOnline ? styles.dutyOnline : styles.dutyOffline,
          ]}
        >
          <View style={styles.dutyLeft}>
            <View
              style={[
                styles.dutyDot,
                { backgroundColor: isOnline ? COLORS.semantic.emerald400 : COLORS.semantic.rose400 },
              ]}
            />
            <Text
              style={[
                styles.dutyText,
                { color: isOnline ? COLORS.semantic.emerald400 : COLORS.semantic.rose400 },
              ]}
            >
              {isOnline ? 'ONLINE & ACCEPTING RIDES' : 'OFFLINE — TAP TO GO ON DUTY'}
            </Text>
          </View>
          <Text style={styles.dutySwitch}>{isOnline ? 'Go Offline' : 'Go Online'}</Text>
        </TouchableOpacity>

        {/* Top 2x2 Metric Grid */}
        <View style={styles.metricsGrid}>
          <Card variant="dark" style={styles.metricCard}>
            <Text style={styles.metricLabel}>WEEK EARNINGS</Text>
            <Text style={[styles.metricValue, { color: COLORS.brand.yellow }]}>
              {earnings ? `₹${earnings.week_total.toLocaleString('en-IN')}` : '—'}
            </Text>
            <Text style={styles.metricPositive}>
              {earnings ? `${earnings.total_trips} trips this week` : 'Loading...'}
            </Text>
          </Card>

          <Card variant="dark" style={styles.metricCard}>
            <Text style={styles.metricLabel}>PILOT RATING</Text>
            <Text style={styles.metricValue}>★ 4.88</Text>
            <Text style={styles.metricSub}>Top Tier • {earnings?.total_trips ?? '—'} rides</Text>
          </Card>

          <Card variant="dark" style={styles.metricCard}>
            <Text style={styles.metricLabel}>HOURS ONLINE</Text>
            <Text style={styles.metricValue}>5h 20m</Text>
            <Text style={styles.metricSub}>Target: 8h daily</Text>
          </Card>

          <Card variant="dark" style={styles.metricCard}>
            <Text style={styles.metricLabel}>COMMISSION</Text>
            <Text style={[styles.metricValue, { color: COLORS.semantic.emerald400 }]}>0%</Text>
            <Text style={styles.metricSub}>Keep 100% of fares</Text>
          </Card>
        </View>

        {/* Incoming Ride Requests */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Incoming Ride Requests</Text>
          <View style={styles.radarPill}>
            <View style={styles.radarDot} />
            <Text style={styles.radarText}>Radar Active (3km)</Text>
          </View>
        </View>

        {activeRequest ? (
          <Card variant="highlight" noPadding style={styles.requestCard}>
            <View style={styles.newTag}>
              <Text style={styles.newTagText}>NEW REQUEST (24s)</Text>
            </View>

            <View style={styles.requestBody}>
              <View style={styles.reqTop}>
                <View style={styles.reqIcon}>
                  <Text style={{ fontSize: 22 }}>🏍️</Text>
                </View>
                <View>
                  <Text style={styles.reqTitle}>GOHOP Bike Trip Request</Text>
                  <Text style={styles.reqSub}>Passenger: Neha Verma (★ 4.9)</Text>
                </View>
              </View>

              <View style={styles.reqRoute}>
                <View style={styles.reqLine}>
                  <MapPin size={16} color={COLORS.semantic.emerald400} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reqPlaceTitle}>Pickup (0.8 km away)</Text>
                    <Text style={styles.reqPlaceAddr}>Koramangala Sony World Signal</Text>
                  </View>
                </View>
                <View style={styles.reqLine}>
                  <Navigation size={16} color={COLORS.brand.yellow} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reqPlaceTitle}>Destination (5.2 km trip)</Text>
                    <Text style={styles.reqPlaceAddr}>MG Road Metro Gate 2</Text>
                  </View>
                </View>
              </View>

              <View style={styles.reqFooter}>
                <View>
                  <Text style={styles.reqFare}>₹95</Text>
                  <Text style={styles.reqPay}>Cashless / UPI</Text>
                </View>

                <View style={styles.reqActions}>
                  <Button
                    variant="outline"
                    size="sm"
                    style={{ borderColor: COLORS.slate[700] }}
                    textStyle={{ color: COLORS.slate[300] }}
                    onPress={() => setActiveRequest(false)}
                  >
                    Decline
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onPress={() =>
                      Alert.alert('Ride Accepted!', 'Navigation started to Koramangala Sony World.')
                    }
                  >
                    Accept Ride
                  </Button>
                </View>
              </View>
            </View>
          </Card>
        ) : (
          <Card variant="dark" style={styles.emptyCard}>
            <Text style={styles.emptyText}>Waiting for incoming trip requests...</Text>
            <Button
              variant="outline"
              size="sm"
              style={{ borderColor: COLORS.slate[700] }}
              textStyle={{ color: COLORS.white }}
              onPress={() => setActiveRequest(true)}
            >
              Simulate New Request
            </Button>
          </Card>
        )}

        {/* Scheduled Carpools */}
        <Text style={styles.sectionTitle}>Your Scheduled Carpools</Text>
        <Card variant="dark" style={styles.carpoolCard}>
          <View style={styles.cpTop}>
            <Badge variant="yellow">Tomorrow 06:00 AM</Badge>
            <Text style={styles.cpSeats}>2/3 Seats Booked</Text>
          </View>
          <Text style={styles.cpRoute}>Bengaluru → Chennai</Text>
          <Text style={styles.cpVia}>Route: Via Hosur & Krishnagiri (340 km)</Text>
          <View style={styles.cpBottom}>
            <Text style={styles.cpFuelLabel}>Estimated Fuel Recovery:</Text>
            <Text style={styles.cpFuelVal}>₹1,560</Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.slate[900] },
  scroll: { padding: 16, gap: 14, paddingBottom: 28 },
  dutyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
  },
  dutyOnline: {
    backgroundColor: 'rgba(16,185,129,0.12)',
    borderColor: 'rgba(16,185,129,0.35)',
  },
  dutyOffline: {
    backgroundColor: 'rgba(251,113,133,0.12)',
    borderColor: 'rgba(251,113,133,0.35)',
  },
  dutyLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dutyDot: { width: 8, height: 8, borderRadius: 4 },
  dutyText: { fontSize: 12, fontWeight: '800' },
  dutySwitch: { fontSize: 11, fontWeight: '700', color: COLORS.slate[300] },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  metricCard: { width: '48.3%', gap: 4, padding: 14 },
  metricLabel: { fontSize: 10, fontWeight: '700', color: COLORS.slate[400], letterSpacing: 0.6 },
  metricValue: { fontSize: 22, fontWeight: '800', color: COLORS.white, marginTop: 2 },
  metricPositive: { fontSize: 10, fontWeight: '700', color: COLORS.semantic.emerald400 },
  metricSub: { fontSize: 10, color: COLORS.slate[400] },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.white },
  radarPill: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  radarDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.semantic.emerald400 },
  radarText: { fontSize: 11, fontWeight: '700', color: COLORS.semantic.emerald400 },
  requestCard: { overflow: 'hidden' },
  newTag: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.brand.yellow,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderBottomLeftRadius: RADIUS.md,
  },
  newTagText: { fontSize: 10, fontWeight: '800', color: COLORS.slate[950] },
  requestBody: { padding: 16, gap: 14 },
  reqTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  reqIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255,204,0,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reqTitle: { fontSize: 15, fontWeight: '800', color: COLORS.white },
  reqSub: { fontSize: 12, color: COLORS.slate[400] },
  reqRoute: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.slate[800],
    gap: 10,
  },
  reqLine: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  reqPlaceTitle: { fontSize: 13, fontWeight: '700', color: COLORS.slate[200] },
  reqPlaceAddr: { fontSize: 12, color: COLORS.slate[400] },
  reqFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reqFare: { fontSize: 22, fontWeight: '800', color: COLORS.brand.yellow },
  reqPay: { fontSize: 11, color: COLORS.slate[400] },
  reqActions: { flexDirection: 'row', gap: 8 },
  emptyCard: { alignItems: 'center', paddingVertical: 24, gap: 12 },
  emptyText: { fontSize: 13, color: COLORS.slate[400] },
  carpoolCard: { gap: 8 },
  cpTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cpSeats: { fontSize: 12, fontWeight: '700', color: COLORS.semantic.emerald400 },
  cpRoute: { fontSize: 15, fontWeight: '800', color: COLORS.white, marginTop: 2 },
  cpVia: { fontSize: 12, color: COLORS.slate[400] },
  cpBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[800],
  },
  cpFuelLabel: { fontSize: 12, color: COLORS.slate[400] },
  cpFuelVal: { fontSize: 14, fontWeight: '800', color: COLORS.brand.yellow },
});
