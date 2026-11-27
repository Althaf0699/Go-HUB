import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Filter, MapPin, Navigation, Search } from 'lucide-react-native';
import { RootStackParamList } from '../../navigation/types';
import { HeaderBar } from '../../components/common/HeaderBar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { bookCarpoolSeat, fetchCarpoolRides } from '../../services/api';
import { useAuthStore } from '../../stores/useAuthStore';
import { useCarpoolStore } from '../../stores/useCarpoolStore';
import { CarpoolRide } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { COLORS, RADIUS } from '../../theme/tokens';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const CarpoolSearchScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { loginAs, logout } = useAuthStore();
  const {
    fromCity,
    toCity,
    date,
    seats,
    instantBookingOnly,
    bookedRideIds,
    publishedRides,
    setFilter,
    markBooked,
  } = useCarpoolStore();

  const [rides, setRides] = React.useState<CarpoolRide[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [bookingId, setBookingId] = React.useState<string | null>(null);

  const loadRides = React.useCallback(async () => {
    setLoading(true);
    const data = await fetchCarpoolRides({
      from_city: fromCity || undefined,
      to_city: toCity || undefined,
      seats,
      instant_only: instantBookingOnly,
    });
    setRides(data);
    setLoading(false);
  }, [fromCity, toCity, seats, instantBookingOnly]);

  React.useEffect(() => {
    loadRides();
  }, [loadRides]);

  const combinedRides = React.useMemo(() => {
    const all = [...publishedRides, ...rides];
    return all.filter((ride) => {
      if (instantBookingOnly && !ride.instantBooking) return false;
      if (ride.availableSeats < seats) return false;
      return true;
    });
  }, [publishedRides, rides, instantBookingOnly, seats]);

  const handleBookSeat = async (ride: CarpoolRide) => {
    setBookingId(ride.id);
    try {
      await bookCarpoolSeat(ride.id, seats);
      markBooked(ride.id);
      Alert.alert(
        'Seat Reserved!',
        `${seats} seat(s) confirmed with ${ride.driverName} (${ride.origin.city} → ${ride.destination.city}).`
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to book seat';
      Alert.alert('Booking Failed', msg);
    } finally {
      setBookingId(null);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <HeaderBar
        roleLabel="Carpools"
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
        {/* Search Form */}
        <Card style={styles.searchCard}>
          <Input
            label="Leaving From"
            icon={<MapPin size={16} color={COLORS.brand.greenDark} />}
            value={fromCity}
            onChangeText={(v) => setFilter('fromCity', v)}
            placeholder="City or hub"
          />
          <Input
            label="Going To"
            icon={<Navigation size={16} color={COLORS.semantic.amber500} />}
            value={toCity}
            onChangeText={(v) => setFilter('toCity', v)}
            placeholder="Destination city"
          />
          <Input
            label="Departure Date"
            value={date}
            onChangeText={(v) => setFilter('date', v)}
            placeholder="YYYY-MM-DD"
          />
          <Button
            variant="primary"
            size="md"
            fullWidth
            onPress={loadRides}
            leftIcon={<Search size={16} color={COLORS.brand.navy} />}
          >
            Find Carpools
          </Button>
        </Card>

        {/* Filters */}
        <Card style={styles.filterCard}>
          <View style={styles.filterHeader}>
            <Filter size={15} color={COLORS.brand.navy} />
            <Text style={styles.filterTitle}>Filters</Text>
          </View>

          <View style={styles.seatsRow}>
            <Text style={styles.filterLabel}>Seats Needed</Text>
            <View style={styles.seatBtns}>
              {[1, 2, 3, 4].map((num) => (
                <TouchableOpacity
                  key={num}
                  onPress={() => setFilter('seats', num)}
                  style={[styles.seatBtn, seats === num && styles.seatBtnActive]}
                >
                  <Text style={[styles.seatBtnText, seats === num && styles.seatBtnTextActive]}>
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.instantRow}>
            <Text style={styles.instantText}>Instant Booking Only</Text>
            <Switch
              value={instantBookingOnly}
              onValueChange={(v) => setFilter('instantBookingOnly', v)}
              trackColor={{ false: COLORS.slate[300], true: COLORS.brand.yellow }}
              thumbColor={COLORS.brand.navy}
            />
          </View>
        </Card>

        <View style={styles.resultHeader}>
          <Text style={styles.resultCount}>
            Showing {combinedRides.length} available highway carpools
          </Text>
          <Text style={styles.resultSort}>Earliest First</Text>
        </View>

        {loading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={COLORS.brand.navy} />
          </View>
        ) : (
          <View style={styles.list}>
            {combinedRides.map((ride) => {
              const isBooked = bookedRideIds.includes(ride.id);
              return (
                <Card
                  key={ride.id}
                  style={[
                    styles.rideCard,
                    isBooked && { borderColor: COLORS.brand.yellow, borderWidth: 2 },
                  ]}
                >
                  <View style={styles.rideTop}>
                    <View style={styles.driverRow}>
                      <Image source={{ uri: ride.driverAvatar }} style={styles.avatar} />
                      <View>
                        <View style={styles.nameBadgeRow}>
                          <Text style={styles.driverName}>{ride.driverName}</Text>
                          <Badge variant="success">ID Verified</Badge>
                        </View>
                        <Text style={styles.ratingText}>
                          ★ {ride.driverRating} • {ride.driverTotalRides} shared rides
                        </Text>
                      </View>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.price}>{formatCurrency(ride.pricePerSeat)}</Text>
                      <Text style={styles.perSeat}>per seat</Text>
                    </View>
                  </View>

                  <View style={styles.routeBox}>
                    <View style={styles.routeItem}>
                      <View style={[styles.dot, { backgroundColor: COLORS.brand.green }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.timeBold}>{ride.departureTime}</Text>
                        <Text style={styles.cityText}>
                          {ride.origin.city} ({ride.origin.address})
                        </Text>
                      </View>
                    </View>
                    <View style={styles.routeItem}>
                      <View style={[styles.dot, { backgroundColor: COLORS.semantic.amber500 }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.timeBold}>{ride.estimatedArrival}</Text>
                        <Text style={styles.cityText}>
                          {ride.destination.city} ({ride.destination.address})
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.carInfo}>
                    <Text style={styles.carText}>
                      {ride.carModel} ({ride.carPlateNumber})
                    </Text>
                    <View style={styles.amenities}>
                      {ride.amenities.map((a) => (
                        <View key={a} style={styles.amenityPill}>
                          <Text style={styles.amenityText}>{a.replace('_', ' ')}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View style={styles.rideBottom}>
                    <Text style={styles.seatsLeft}>
                      ✓ {ride.availableSeats} of {ride.totalSeats} seats left
                    </Text>
                    <Button
                      variant={isBooked ? 'success' : 'primary'}
                      size="sm"
                      loading={bookingId === ride.id}
                      disabled={isBooked}
                      onPress={() => handleBookSeat(ride)}
                    >
                      {isBooked ? 'Seat Reserved!' : 'Book This Seat'}
                    </Button>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.surface.background },
  scroll: { padding: 16, gap: 14, paddingBottom: 28 },
  searchCard: { gap: 10 },
  filterCard: { gap: 12 },
  filterHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  filterTitle: { fontSize: 14, fontWeight: '800', color: COLORS.brand.navy },
  seatsRow: { gap: 8 },
  filterLabel: { fontSize: 12, fontWeight: '600', color: COLORS.slate[600] },
  seatBtns: { flexDirection: 'row', gap: 8 },
  seatBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  seatBtnActive: { backgroundColor: COLORS.brand.navy, borderColor: COLORS.brand.navy },
  seatBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.slate[700] },
  seatBtnTextActive: { color: COLORS.white },
  instantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[100],
  },
  instantText: { fontSize: 13, fontWeight: '600', color: COLORS.slate[700] },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  resultCount: { fontSize: 12, color: COLORS.slate[500] },
  resultSort: { fontSize: 12, fontWeight: '700', color: COLORS.slate[700] },
  loader: { paddingVertical: 32, alignItems: 'center' },
  list: { gap: 12 },
  rideCard: { gap: 12 },
  rideTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[100],
  },
  driverRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.slate[200] },
  nameBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  driverName: { fontSize: 15, fontWeight: '800', color: COLORS.brand.navy },
  ratingText: { fontSize: 11, color: COLORS.semantic.amber600, fontWeight: '600', marginTop: 2 },
  price: { fontSize: 20, fontWeight: '800', color: COLORS.brand.navy },
  perSeat: { fontSize: 11, color: COLORS.slate[500] },
  routeBox: { gap: 8 },
  routeItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  dot: { width: 9, height: 9, borderRadius: 5, marginTop: 4 },
  timeBold: { fontSize: 12, fontWeight: '800', color: COLORS.slate[900] },
  cityText: { fontSize: 12, color: COLORS.slate[600] },
  carInfo: { gap: 6, paddingTop: 4 },
  carText: { fontSize: 12, fontWeight: '700', color: COLORS.slate[800] },
  amenities: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  amenityPill: {
    backgroundColor: COLORS.slate[100],
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  amenityText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.slate[600],
    textTransform: 'uppercase',
  },
  rideBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[100],
  },
  seatsLeft: { fontSize: 12, fontWeight: '700', color: COLORS.brand.greenDark },
});
