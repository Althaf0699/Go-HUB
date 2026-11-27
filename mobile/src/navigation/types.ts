import { NavigatorScreenParams } from '@react-navigation/native';

export type PassengerTabParamList = {
  BookRide: undefined;
  CarpoolSearch: undefined;
  RideHistory: undefined;
  SafetyTab: undefined;
};

export type DriverTabParamList = {
  DriverDashboard: undefined;
  OfferRide: undefined;
  Earnings: undefined;
};

export type RootStackParamList = {
  Landing: undefined;
  Safety: undefined;
  Login: undefined;
  Register: undefined;
  PassengerTabs: NavigatorScreenParams<PassengerTabParamList> | undefined;
  DriverTabs: NavigatorScreenParams<DriverTabParamList> | undefined;
  AdminDashboard: undefined;
};
