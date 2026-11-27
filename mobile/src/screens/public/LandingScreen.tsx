import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  ArrowRight,
  Bike,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react-native';
import { RootStackParamList } from '../../navigation/types';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { CITY_RIDE_OPTIONS, MOCK_CARPOOL_RIDES } from '../../services/mockData';
import { formatCurrency } from '../../utils/formatters';
import { useAuthStore } from '../../stores/useAuthStore';
import { useRideStore } from '../../stores/useRideStore';
import { useCarpoolStore } from '../../stores/useCarpoolStore';
import { COLORS, RADIUS } from '../../theme/tokens';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const VEHICLE_EMOJI: Record<string, string> = {
  bike: '🏍️',
  auto: '🛺',
  cab_economy: '🚗',
  cab_premium: '🚘',
};

export const LandingScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { role, loginAs } = useAuthStore();
  const { setPickup, setDropoff, setSelectedRideType } = useRideStore();
  const { setFilter } = useCarpoolStore();

  const [activeTab, setActiveTab] = React.useState<'city' | 'carpool'>('city');
  const [pickupInput, setPickupInput] = React.useState('Indiranagar, Bengaluru');
  const [dropoffInput, setDropoffInput] = React.useState('Whitefield Tech Park');
  const [fromCityInput, setFromCityInput] = React.useState('Bengaluru');
  const [toCityInput, setToCityInput] = React.useState('Mysuru');

  const handleBookCity = () => {
    setPickup({ address: pickupInput, city: 'Bengaluru', lat: 12.9784, lng: 77.6408 });
    setDropoff({ address: dropoffInput, city: 'Bengaluru', lat: 12.9698, lng: 77.7499 });
    loginAs('passenger');
    navigation.navigate('PassengerTabs', { screen: 'BookRide' });
  };

  const handleSearchCarpool = () => {
    setFilter('fromCity', fromCityInput);
    setFilter('toCity', toCityInput);
    loginAs('passenger');
    navigation.navigate('PassengerTabs', { screen: 'CarpoolSearch' });
  };

  const switchRole = (targetRole: 'passenger' | 'driver' | 'admin') => {
    loginAs(targetRole);
    if (targetRole === 'passenger') {
      navigation.navigate('PassengerTabs', { screen: 'BookRide' });
    } else if (targetRole === 'driver') {
      navigation.navigate('DriverTabs', { screen: 'DriverDashboard' });
    } else {
      navigation.navigate('AdminDashboard');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Top Navbar */}
      <View style={styles.topNav}>
        <BrandLogo size="sm" showTagline />
        <View style={styles.navActions}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Safety')}
            style={styles.safetyPill}
          >
            <ShieldCheck size={14} color={COLORS.brand.greenDark} />
            <Text style={styles.safetyPillText}>Safety</Text>
          </TouchableOpacity>
          <Button
            variant="primary"
            size="sm"
            onPress={() => navigation.navigate('Login')}
          >
            Sign In
          </Button>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Role Preview Banner */}
        <View style={styles.roleBanner}>
          <Text style={styles.roleBannerLabel}>QUICK PORTAL PREVIEW</Text>
          <View style={styles.roleBtnRow}>
            {(['passenger', 'driver', 'admin'] as const).map((r) => (
              <TouchableOpacity
                key={r}
                onPress={() => switchRole(r)}
                style={[
                  styles.roleChip,
                  role === r && styles.roleChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.roleChipText,
                    role === r && styles.roleChipTextActive,
                  ]}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.heroTag}>
            <Sparkles size={14} color={COLORS.brand.yellow} />
            <Text style={styles.heroTagText}>India's Unified Urban & Highway Ride App</Text>
          </View>

          <Text style={styles.heroTitle}>
            Beat city traffic.{' '}
            <Text style={{ color: COLORS.brand.yellow }}>Share the journey</Text> on highways.
          </Text>

          <Text style={styles.heroSubtitle}>
            Hop on a Rapido-style Bike or Auto for daily rush, or carpool BlaBlaCar-style with
            verified drivers for affordable intercity trips.
          </Text>

          {/* Dual Engine Floating Widget */}
          <Card noPadding style={styles.widgetCard}>
            <View style={styles.tabHeader}>
              <TouchableOpacity
                onPress={() => setActiveTab('city')}
                style={[styles.tabBtn, activeTab === 'city' && styles.tabBtnActive]}
              >
                <Bike
                  size={16}
                  color={activeTab === 'city' ? COLORS.brand.yellow : COLORS.slate[600]}
                />
                <Text style={[styles.tabText, activeTab === 'city' && styles.tabTextActive]}>
                  City Rides
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setActiveTab('carpool')}
                style={[styles.tabBtn, activeTab === 'carpool' && styles.tabBtnActive]}
              >
                <Users
                  size={16}
                  color={activeTab === 'carpool' ? COLORS.brand.yellow : COLORS.slate[600]}
                />
                <Text style={[styles.tabText, activeTab === 'carpool' && styles.tabTextActive]}>
                  Intercity Carpool
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.widgetBody}>
              {activeTab === 'city' ? (
                <>
                  <Input
                    label="Pickup Location"
                    icon={<MapPin size={16} color={COLORS.brand.green} />}
                    value={pickupInput}
                    onChangeText={setPickupInput}
                    placeholder="Enter pickup point"
                  />
                  <Input
                    label="Destination"
                    icon={<Navigation size={16} color={COLORS.semantic.amber500} />}
                    value={dropoffInput}
                    onChangeText={setDropoffInput}
                    placeholder="Where are you hopping to?"
                  />
                  <View style={styles.quickModes}>
                    {[
                      { id: 'bike' as const, label: 'Bike', price: 'from ₹35', active: true },
                      { id: 'auto' as const, label: 'Auto', price: 'from ₹50', active: false },
                      { id: 'cab_economy' as const, label: 'Cab', price: 'from ₹90', active: false },
                    ].map((m) => (
                      <TouchableOpacity
                        key={m.id}
                        onPress={() => {
                          setSelectedRideType(m.id);
                          handleBookCity();
                        }}
                        style={[styles.modeBox, m.active && styles.modeBoxActive]}
                      >
                        <Text style={styles.modeTitle}>{m.label}</Text>
                        <Text style={[styles.modePrice, m.active && { color: COLORS.brand.greenDark }]}>
                          {m.price}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onPress={handleBookCity}
                    rightIcon={<ArrowRight size={18} color={COLORS.brand.navy} />}
                  >
                    See Available Rides & Fares
                  </Button>
                </>
              ) : (
                <>
                  <Input
                    label="Departure City"
                    icon={<MapPin size={16} color={COLORS.brand.navy} />}
                    value={fromCityInput}
                    onChangeText={setFromCityInput}
                    placeholder="Leaving from..."
                  />
                  <Input
                    label="Destination City"
                    icon={<Navigation size={16} color={COLORS.semantic.amber500} />}
                    value={toCityInput}
                    onChangeText={setToCityInput}
                    placeholder="Going to..."
                  />
                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    onPress={handleSearchCarpool}
                  >
                    Search Shared Rides
                  </Button>
                </>
              )}
            </View>
          </Card>

          {/* Proof Stats */}
          <View style={styles.proofRow}>
            <View style={styles.proofItem}>
              <Text style={styles.proofValue}>3 Mins</Text>
              <Text style={styles.proofLabel}>Avg. City Pickup</Text>
            </View>
            <View style={styles.proofItem}>
              <Text style={[styles.proofValue, { color: COLORS.brand.yellow }]}>₹0</Text>
              <Text style={styles.proofLabel}>Hidden Fees</Text>
            </View>
            <View style={styles.proofItem}>
              <Text style={[styles.proofValue, { color: COLORS.semantic.emerald400 }]}>100%</Text>
              <Text style={styles.proofLabel}>Govt ID Verified</Text>
            </View>
          </View>
        </View>

        {/* Mobility Categories */}
        <View style={styles.section}>
          <Badge variant="yellow">Dual Mobility System</Badge>
          <Text style={styles.sectionTitle}>One App. Every Travel Need.</Text>
          <Text style={styles.sectionSub}>
            Slice through office rush or book comfortable intercity seats in seconds.
          </Text>

          <View style={styles.grid}>
            {CITY_RIDE_OPTIONS.map((option) => (
              <Card key={option.id} style={styles.categoryCard}>
                <View style={styles.catHeader}>
                  <View style={styles.emojiBox}>
                    <Text style={styles.emoji}>{VEHICLE_EMOJI[option.id] || '🚗'}</Text>
                  </View>
                  {option.tag && <Badge variant="yellow">{option.tag}</Badge>}
                </View>

                <Text style={styles.catTitle}>{option.title}</Text>
                <Text style={styles.catDesc}>{option.description}</Text>

                <View style={styles.catFooter}>
                  <View>
                    <Text style={styles.startsAt}>Starts at</Text>
                    <Text style={styles.catPrice}>{formatCurrency(option.basePrice)}</Text>
                  </View>
                  <Button
                    variant="outline"
                    size="sm"
                    onPress={() => {
                      setSelectedRideType(option.id);
                      loginAs('passenger');
                      navigation.navigate('PassengerTabs', { screen: 'BookRide' });
                    }}
                    rightIcon={<ChevronRight size={14} color={COLORS.brand.navy} />}
                  >
                    Book
                  </Button>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Popular Highway Routes */}
        <View style={[styles.section, { backgroundColor: COLORS.white }]}>
          <Badge variant="success">Highway Carpool</Badge>
          <Text style={styles.sectionTitle}>Popular Verified Routes</Text>
          <Text style={styles.sectionSub}>
            Travel in private cars at a fraction of bus or flight fares.
          </Text>

          <View style={styles.grid}>
            {MOCK_CARPOOL_RIDES.map((ride) => (
              <Card key={ride.id} style={styles.carpoolCard}>
                <View style={styles.driverRow}>
                  <View style={styles.driverLeft}>
                    <Image source={{ uri: ride.driverAvatar }} style={styles.avatar} />
                    <View>
                      <Text style={styles.driverName}>{ride.driverName}</Text>
                      <Text style={styles.driverRating}>★ {ride.driverRating} Verified</Text>
                    </View>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.seatPrice}>{formatCurrency(ride.pricePerSeat)}</Text>
                    <Text style={styles.perSeat}>/seat</Text>
                  </View>
                </View>

                <View style={styles.routeBox}>
                  <View style={styles.routeLine}>
                    <View style={[styles.dot, { backgroundColor: COLORS.brand.green }]} />
                    <Text style={styles.routeText}>
                      {ride.origin.city}{' '}
                      <Text style={styles.routeAddr}>({ride.origin.address})</Text>
                    </Text>
                  </View>
                  <View style={styles.routeLine}>
                    <View style={[styles.dot, { backgroundColor: COLORS.semantic.amber500 }]} />
                    <Text style={styles.routeText}>
                      {ride.destination.city}{' '}
                      <Text style={styles.routeAddr}>({ride.destination.address})</Text>
                    </Text>
                  </View>
                </View>

                <View style={styles.cardBottom}>
                  <View style={styles.timeRow}>
                    <Clock size={14} color={COLORS.slate[500]} />
                    <Text style={styles.timeText}>{ride.departureTime}</Text>
                  </View>
                  <Badge variant="yellow">{ride.availableSeats} seats left</Badge>
                </View>

                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onPress={() => {
                    loginAs('passenger');
                    navigation.navigate('PassengerTabs', { screen: 'CarpoolSearch' });
                  }}
                >
                  Select This Ride
                </Button>
              </Card>
            ))}
          </View>
        </View>

        {/* Partner CTA */}
        <View style={styles.partnerSection}>
          <Badge variant="yellow">Partner with GOHOP</Badge>
          <Text style={styles.partnerTitle}>
            Have a bike, auto, or driving out of town? Earn on every trip.
          </Text>
          <Text style={styles.partnerDesc}>
            Zero commission daily pilot earnings or recover highway fuel costs with verified
            co-passengers.
          </Text>
          <View style={styles.perksRow}>
            <View style={styles.perk}>
              <CheckCircle2 size={14} color={COLORS.brand.green} />
              <Text style={styles.perkText}>Daily Instant Payouts</Text>
            </View>
            <View style={styles.perk}>
              <CheckCircle2 size={14} color={COLORS.brand.green} />
              <Text style={styles.perkText}>₹5L Accidental Cover</Text>
            </View>
          </View>
          <View style={styles.partnerButtons}>
            <Button variant="primary" size="md" fullWidth onPress={() => switchRole('driver')}>
              Open Driver Partner Hub
            </Button>
            <Button
              variant="outline"
              size="md"
              fullWidth
              style={{ borderColor: COLORS.slate[700] }}
              textStyle={{ color: COLORS.white }}
              onPress={() => {
                loginAs('driver');
                navigation.navigate('DriverTabs', { screen: 'OfferRide' });
              }}
            >
              Publish Highway Route
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.white },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[200],
  },
  navActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  safetyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.greenLight,
  },
  safetyPillText: { fontSize: 12, fontWeight: '700', color: COLORS.brand.greenDark },
  scrollContent: { paddingBottom: 32 },
  roleBanner: {
    backgroundColor: COLORS.brand.navyDark,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleBannerLabel: { fontSize: 10, fontWeight: '800', color: COLORS.slate[400], letterSpacing: 0.6 },
  roleBtnRow: { flexDirection: 'row', gap: 6 },
  roleChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.slate[800],
  },
  roleChipActive: { backgroundColor: COLORS.brand.yellow },
  roleChipText: { fontSize: 11, fontWeight: '700', color: COLORS.slate[300] },
  roleChipTextActive: { color: COLORS.brand.navy },
  hero: {
    backgroundColor: COLORS.brand.navy,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 28,
    gap: 14,
  },
  heroTag: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255,204,0,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,204,0,0.3)',
  },
  heroTagText: { color: COLORS.brand.yellow, fontSize: 11, fontWeight: '700' },
  heroTitle: { fontSize: 28, fontWeight: '800', color: COLORS.white, lineHeight: 34 },
  heroSubtitle: { fontSize: 14, color: COLORS.slate[300], lineHeight: 20 },
  widgetCard: { borderRadius: RADIUS.xxl, overflow: 'hidden', marginTop: 4 },
  tabHeader: {
    flexDirection: 'row',
    backgroundColor: COLORS.slate[100],
    padding: 6,
    gap: 6,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: RADIUS.lg,
  },
  tabBtnActive: { backgroundColor: COLORS.brand.navy },
  tabText: { fontSize: 13, fontWeight: '700', color: COLORS.slate[600] },
  tabTextActive: { color: COLORS.white },
  widgetBody: { padding: 16, gap: 12 },
  quickModes: { flexDirection: 'row', gap: 8 },
  modeBox: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  modeBoxActive: {
    borderWidth: 2,
    borderColor: COLORS.brand.yellow,
    backgroundColor: COLORS.semantic.amber50,
  },
  modeTitle: { fontSize: 12, fontWeight: '800', color: COLORS.slate[900] },
  modePrice: { fontSize: 11, fontWeight: '600', color: COLORS.slate[600], marginTop: 2 },
  proofRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[800],
  },
  proofItem: { flex: 1 },
  proofValue: { fontSize: 20, fontWeight: '800', color: COLORS.white },
  proofLabel: { fontSize: 11, color: COLORS.slate[400], marginTop: 2 },
  section: { paddingHorizontal: 16, paddingVertical: 24, backgroundColor: COLORS.slate[50], gap: 8 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: COLORS.brand.navy, marginTop: 4 },
  sectionSub: { fontSize: 13, color: COLORS.slate[600], marginBottom: 8 },
  grid: { gap: 12 },
  categoryCard: { gap: 10 },
  catHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  emojiBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.semantic.amber50,
    borderWidth: 1,
    borderColor: COLORS.semantic.amber200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 22 },
  catTitle: { fontSize: 16, fontWeight: '800', color: COLORS.brand.navy },
  catDesc: { fontSize: 12, color: COLORS.slate[500], lineHeight: 18 },
  catFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[100],
  },
  startsAt: { fontSize: 10, color: COLORS.slate[500], fontWeight: '600' },
  catPrice: { fontSize: 17, fontWeight: '800', color: COLORS.brand.navy },
  carpoolCard: { gap: 12 },
  driverRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  driverLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.slate[200] },
  driverName: { fontSize: 14, fontWeight: '700', color: COLORS.brand.navy },
  driverRating: { fontSize: 11, fontWeight: '600', color: COLORS.semantic.amber600, marginTop: 2 },
  seatPrice: { fontSize: 18, fontWeight: '800', color: COLORS.brand.navy },
  perSeat: { fontSize: 11, color: COLORS.slate[500] },
  routeBox: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.slate[100],
    gap: 8,
  },
  routeLine: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  routeText: { fontSize: 12, fontWeight: '700', color: COLORS.slate[800], flex: 1 },
  routeAddr: { fontWeight: '400', color: COLORS.slate[500] },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeText: { fontSize: 12, color: COLORS.slate[500], fontWeight: '500' },
  partnerSection: {
    margin: 16,
    padding: 20,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.brand.navy,
    gap: 12,
  },
  partnerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.white, lineHeight: 26 },
  partnerDesc: { fontSize: 13, color: COLORS.slate[300], lineHeight: 19 },
  perksRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, paddingVertical: 4 },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  perkText: { fontSize: 12, color: COLORS.slate[200], fontWeight: '600' },
  partnerButtons: { gap: 10, marginTop: 4 },
});
