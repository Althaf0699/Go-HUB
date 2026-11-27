import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MapPin, Navigation, XCircle } from 'lucide-react-native';
import { RootStackParamList } from '../../navigation/types';
import { HeaderBar } from '../../components/common/HeaderBar';
import { SimulatedMap } from '../../components/common/SimulatedMap';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { estimateFare } from '../../services/api';
import { CITY_RIDE_OPTIONS } from '../../services/mockData';
import { useAuthStore } from '../../stores/useAuthStore';
import { useRideStore } from '../../stores/useRideStore';
import { CityRideType } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { COLORS, RADIUS } from '../../theme/tokens';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const VEHICLE_EMOJI: Record<string, string> = {
  bike: '🏍️',
  auto: '🛺',
  cab_economy: '🚗',
  cab_premium: '🚘',
};

export const BookRideScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { loginAs, logout } = useAuthStore();
  const {
    pickup,
    dropoff,
    selectedRideType,
    status,
    otpCode,
    setPickup,
    setDropoff,
    setSelectedRideType,
    requestRide,
    cancelRide,
  } = useRideStore();

  const [pickupText, setPickupText] = React.useState(
    pickup?.address || 'MG Road Metro, Bengaluru'
  );
  const [dropoffText, setDropoffText] = React.useState(
    dropoff?.address || 'Koramangala 5th Block'
  );
  const [fareMap, setFareMap] = React.useState<Record<CityRideType, number>>({
    bike: 0,
    auto: 0,
    cab_economy: 0,
    cab_premium: 0,
  });
  const [faresLoading, setFaresLoading] = React.useState(false);

  const loadFares = React.useCallback(async (pLat: number, pLng: number, dLat: number, dLng: number) => {
    setFaresLoading(true);
    try {
      const estimates: any[] = await estimateFare({
        pickup: { address: pickupText, lat: pLat, lng: pLng },
        dropoff: { address: dropoffText, lat: dLat, lng: dLng },
      });
      if (Array.isArray(estimates) && estimates.length > 0) {
        const map: Record<string, number> = {};
        estimates.forEach((e: any) => { map[e.vehicle_type || e.id] = e.estimatedFare ?? e.estimated_fare; });
        setFareMap((prev) => ({ ...prev, ...map }));
      }
    } catch {
      // keep default fares from CITY_RIDE_OPTIONS
    } finally {
      setFaresLoading(false);
    }
  }, [pickupText, dropoffText]);

  React.useEffect(() => {
    loadFares(12.9756, 77.6066, 12.9352, 77.6245);
  }, []);

  const selectedOption =
    CITY_RIDE_OPTIONS.find((o) => o.id === selectedRideType) || CITY_RIDE_OPTIONS[0];

  const handleConfirm = () => {
    const pLat = 12.9756, pLng = 77.6066, dLat = 12.9352, dLng = 77.6245;
    setPickup({ address: pickupText, city: 'Bengaluru', lat: pLat, lng: pLng });
    setDropoff({ address: dropoffText, city: 'Bengaluru', lat: dLat, lng: dLng });
    loadFares(pLat, pLng, dLat, dLng);
    requestRide();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        roleLabel="Passenger"
        rightActionLabel="Driver Mode"
        onRightAction={() => {
          loginAs('driver');
          navigation.reset({ index: 0, routes: [{ name: 'DriverTabs' }] });
        }}
        onLogoPress={() => navigation.navigate('Landing')}
        onLogout={() => {
          logout();
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        }}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Simulated Live Map & Status Card */}
        <Card noPadding style={styles.mapCard}>
          <SimulatedMap
            rideType={selectedRideType}
            isSearching={status === 'searching'}
          />
          <View style={styles.statusBody}>
            {status === 'idle' ? (
              <View style={styles.idleBox}>
                <Text style={styles.idleTitle}>Ready for your trip?</Text>
                <Text style={styles.idleSub}>
                  Select your vehicle type below and confirm to match with nearby pilots.
                </Text>
              </View>
            ) : (
              <View style={styles.searchingWrap}>
                <View style={styles.searchingTop}>
                  <ActivityIndicator size="small" color={COLORS.brand.yellowDark} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.searchingTitle}>Contacting nearby pilots...</Text>
                    <Text style={styles.searchingSub}>
                      Matched with a top-rated pilot near your pickup
                    </Text>
                  </View>
                </View>

                <View style={styles.pilotBox}>
                  <View style={styles.pilotLeft}>
                    <View style={styles.pilotAvatar}>
                      <Text style={styles.pilotInitials}>VS</Text>
                    </View>
                    <View>
                      <Text style={styles.pilotLabel}>MATCHED PILOT</Text>
                      <Text style={styles.pilotName}>Vikram Singh</Text>
                      <Text style={styles.pilotRating}>★ 4.88 • 850+ rides</Text>
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end', gap: 3 }}>
                    <Text style={styles.plateText}>KA 05 EQ 4192</Text>
                    <Text style={styles.modelText}>Bajaj Pulsar 150</Text>
                    <Badge variant="success">OTP: {otpCode}</Badge>
                  </View>
                </View>
              </View>
            )}
          </View>
        </Card>

        {/* Booking Controls Card */}
        <Card style={styles.bookingCard}>
          <View style={styles.bookingHeader}>
            <Text style={styles.bookingTitle}>Book Urban Ride</Text>
            <Badge variant="yellow">Rapido Mode</Badge>
          </View>

          <Input
            label="Pickup"
            icon={<MapPin size={16} color={COLORS.brand.greenDark} />}
            value={pickupText}
            onChangeText={setPickupText}
            editable={status === 'idle'}
            placeholder="Enter pickup location"
          />

          <Input
            label="Destination"
            icon={<Navigation size={16} color={COLORS.semantic.amber500} />}
            value={dropoffText}
            onChangeText={setDropoffText}
            editable={status === 'idle'}
            placeholder="Enter dropoff location"
          />

          <Text style={styles.vehicleSectionLabel}>AVAILABLE VEHICLES</Text>
          <View style={styles.vehicleList}>
            {CITY_RIDE_OPTIONS.map((opt) => {
              const isSelected = opt.id === selectedRideType;
              const fare = fareMap[opt.id] || (opt.basePrice + 35);
              return (
                <TouchableOpacity
                  key={opt.id}
                  activeOpacity={0.85}
                  disabled={status !== 'idle'}
                  onPress={() => setSelectedRideType(opt.id)}
                  style={[styles.vehicleItem, isSelected && styles.vehicleItemSelected]}
                >
                  <View style={styles.vehicleLeft}>
                    <View style={styles.vehicleIconBox}>
                      <Text style={styles.vehicleEmoji}>{VEHICLE_EMOJI[opt.id] || '🚗'}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={styles.vehicleTitleRow}>
                        <Text style={styles.vehicleTitle}>{opt.title}</Text>
                        <Text style={styles.vehicleEta}>{opt.estimatedTimeMin}m away</Text>
                      </View>
                      <Text style={styles.vehicleDesc} numberOfLines={2}>
                        {opt.description}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.vehicleRight}>
                    {faresLoading ? (
                      <ActivityIndicator size="small" color={COLORS.brand.navy} />
                    ) : (
                      <Text style={styles.vehiclePrice}>{formatCurrency(fare)}</Text>
                    )}
                    <Text style={styles.noSurge}>No surge</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {status === 'idle' ? (
            <Button variant="primary" size="lg" fullWidth onPress={handleConfirm}>
              Confirm & Request {selectedOption.title}
            </Button>
          ) : (
            <Button
              variant="destructive"
              size="lg"
              fullWidth
              onPress={cancelRide}
              leftIcon={<XCircle size={18} color={COLORS.white} />}
            >
              Cancel Ride Request
            </Button>
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.surface.background },
  scroll: { padding: 16, gap: 16, paddingBottom: 28 },
  mapCard: { overflow: 'hidden' },
  statusBody: { padding: 16 },
  idleBox: { alignItems: 'center', paddingVertical: 6, gap: 4 },
  idleTitle: { fontSize: 15, fontWeight: '800', color: COLORS.brand.navy },
  idleSub: { fontSize: 12, color: COLORS.slate[500], textAlign: 'center' },
  searchingWrap: { gap: 12 },
  searchingTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchingTitle: { fontSize: 14, fontWeight: '800', color: COLORS.brand.navy },
  searchingSub: { fontSize: 12, color: COLORS.slate[500] },
  pilotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.slate[50],
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    borderRadius: RADIUS.lg,
    padding: 12,
  },
  pilotLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pilotAvatar: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.brand.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pilotInitials: { fontSize: 15, fontWeight: '800', color: COLORS.brand.navy },
  pilotLabel: { fontSize: 10, fontWeight: '700', color: COLORS.slate[500] },
  pilotName: { fontSize: 14, fontWeight: '800', color: COLORS.brand.navy },
  pilotRating: { fontSize: 11, fontWeight: '600', color: COLORS.semantic.amber600 },
  plateText: { fontSize: 12, fontWeight: '800', color: COLORS.slate[900] },
  modelText: { fontSize: 11, color: COLORS.slate[500] },
  bookingCard: { gap: 12 },
  bookingHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bookingTitle: { fontSize: 18, fontWeight: '800', color: COLORS.brand.navy },
  vehicleSectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.slate[500],
    letterSpacing: 0.5,
    marginTop: 4,
  },
  vehicleList: { gap: 8 },
  vehicleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.white,
    gap: 8,
  },
  vehicleItemSelected: {
    borderWidth: 2,
    borderColor: COLORS.brand.yellow,
    backgroundColor: COLORS.semantic.amber50,
  },
  vehicleLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  vehicleIconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.slate[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleEmoji: { fontSize: 20 },
  vehicleTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  vehicleTitle: { fontSize: 14, fontWeight: '800', color: COLORS.slate[900] },
  vehicleEta: { fontSize: 10, fontWeight: '600', color: COLORS.slate[500] },
  vehicleDesc: { fontSize: 11, color: COLORS.slate[500], marginTop: 2 },
  vehicleRight: { alignItems: 'flex-end' },
  vehiclePrice: { fontSize: 15, fontWeight: '800', color: COLORS.brand.navy },
  noSurge: { fontSize: 10, fontWeight: '700', color: COLORS.brand.greenDark },
});
