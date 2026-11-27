import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  Clock,
  DollarSign,
  PlusCircle,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react-native';

import { DriverTabParamList, PassengerTabParamList, RootStackParamList } from './types';
import { LandingScreen } from '../screens/public/LandingScreen';
import { SafetyScreen } from '../screens/public/SafetyScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { BookRideScreen } from '../screens/passenger/BookRideScreen';
import { CarpoolSearchScreen } from '../screens/passenger/CarpoolSearchScreen';
import { RideHistoryScreen } from '../screens/passenger/RideHistoryScreen';
import { DriverDashboardScreen } from '../screens/driver/DriverDashboardScreen';
import { OfferRideScreen } from '../screens/driver/OfferRideScreen';
import { EarningsScreen } from '../screens/driver/EarningsScreen';
import { AdminDashboardScreen } from '../screens/admin/AdminDashboardScreen';
import { COLORS } from '../theme/tokens';

const Stack = createNativeStackNavigator<RootStackParamList>();
const PassengerTab = createBottomTabNavigator<PassengerTabParamList>();
const DriverTab = createBottomTabNavigator<DriverTabParamList>();

const PassengerTabs: React.FC = () => (
  <PassengerTab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.brand.navy,
      tabBarInactiveTintColor: COLORS.slate[400],
      tabBarStyle: {
        backgroundColor: COLORS.white,
        borderTopColor: COLORS.slate[200],
        height: 62,
        paddingBottom: 8,
        paddingTop: 6,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '700',
      },
    }}
  >
    <PassengerTab.Screen
      name="BookRide"
      component={BookRideScreen}
      options={{
        title: 'City Ride',
        tabBarIcon: ({ color, size }) => <Zap size={size} color={color} />,
      }}
    />
    <PassengerTab.Screen
      name="CarpoolSearch"
      component={CarpoolSearchScreen}
      options={{
        title: 'Carpool',
        tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
      }}
    />
    <PassengerTab.Screen
      name="RideHistory"
      component={RideHistoryScreen}
      options={{
        title: 'My Trips',
        tabBarIcon: ({ color, size }) => <Clock size={size} color={color} />,
      }}
    />
    <PassengerTab.Screen
      name="SafetyTab"
      component={SafetyScreen}
      options={{
        title: 'Safety',
        tabBarIcon: ({ color, size }) => <Shield size={size} color={color} />,
      }}
    />
  </PassengerTab.Navigator>
);

const DriverTabs: React.FC = () => (
  <DriverTab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: COLORS.brand.yellow,
      tabBarInactiveTintColor: COLORS.slate[400],
      tabBarStyle: {
        backgroundColor: COLORS.slate[950],
        borderTopColor: COLORS.slate[800],
        height: 62,
        paddingBottom: 8,
        paddingTop: 6,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '700',
      },
    }}
  >
    <DriverTab.Screen
      name="DriverDashboard"
      component={DriverDashboardScreen}
      options={{
        title: 'Cockpit',
        tabBarIcon: ({ color, size }) => <TrendingUp size={size} color={color} />,
      }}
    />
    <DriverTab.Screen
      name="OfferRide"
      component={OfferRideScreen}
      options={{
        title: 'Offer Carpool',
        tabBarIcon: ({ color, size }) => <PlusCircle size={size} color={color} />,
      }}
    />
    <DriverTab.Screen
      name="Earnings"
      component={EarningsScreen}
      options={{
        title: 'Earnings',
        tabBarIcon: ({ color, size }) => <DollarSign size={size} color={color} />,
      }}
    />
  </DriverTab.Navigator>
);

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Landing" component={LandingScreen} />
        <Stack.Screen name="Safety" component={SafetyScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="PassengerTabs" component={PassengerTabs} />
        <Stack.Screen name="DriverTabs" component={DriverTabs} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
